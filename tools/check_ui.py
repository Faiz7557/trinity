import itertools
import sys
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

from trinity_planner.core import DOMAINS as D
from trinity_planner.core import LEVELS, ROOT, read_json, route, validate
from trinity_planner.library import dashboard, library

root = Path(__file__).resolve().parents[1]
P = validate(read_json(ROOT / "defaults.json"))


def docs():
    return list(library().values())


tmp = tempfile.TemporaryDirectory()
demo = Path(tmp.name) / "demo.html"
demo.write_text(dashboard(), encoding="utf-8")
with sync_playwright() as pw:
    b = pw.chromium.launch(channel="msedge" if sys.platform == "win32" else None, headless=True)
    pg = b.new_page(viewport={"width": 1370, "height": 960}, reduced_motion="reduce")
    errors = []
    pg.on("pageerror", lambda e: errors.append(str(e)))
    pg.on("console", lambda m: print(m.text[:110]) if m.type == "error" else None)
    pg.set_default_timeout(2500)
    pg.add_init_script(
        "Object.defineProperty(navigator,'clipboard',{value:{writeText:async v=>window.__testcopy=v}})"
    )
    pg.goto(demo.as_uri())
    pg.evaluate("document.fonts.ready")
    print(pg.evaluate("Array.from(document.fonts,x=>[x.family,x.status])"))

    def shot(n):
        if n in ("home", "graph", "prompts") and "--screenshots" in sys.argv:
            (root / "docs").mkdir(exist_ok=True)
            pg.mouse.move(0, 0)
            pg.screenshot(path=str(root / "docs" / (n + ".png")), animations="disabled")

    def go(k):
        pg.evaluate("k=>{history.replaceState(null,'','#'+k);render()}", k)

    def narrow(w, h=860):
        pg.set_viewport_size({"width": w, "height": h})
        pg.evaluate("resetLayout()")

    def fits():
        assert pg.evaluate("document.documentElement.scrollWidth<=innerWidth"), pg.url

    print(errors)
    shot("home")
    cases = []
    for d, level, bits in itertools.product(D, LEVELS, itertools.product([0, 1], repeat=3)):
        ids = [k for k, v in zip(P, bits, strict=True) if v]
        r = route(P, d, level, ids)
        cases.append([d, level, ids, [r["mode"], [j["id"] for j in r["jobs"]]]])
    assert pg.evaluate(
        "xs=>xs.every(([d,l,i,r])=>JSON.stringify(simulate(d,l,i))===JSON.stringify(r))", cases
    )
    pg.locator("#level label").last.click()
    assert pg.locator(".stage").count() == 3
    shot("parallel")
    for n in (2, 1, 0):
        pg.locator(".options input:checked").first.uncheck()
        assert pg.locator(".stage").count() == {2: 2, 1: 2, 0: 0}[n]
    pg.keyboard.press("Control+k")
    assert pg.evaluate("document.activeElement.id==='q'")
    pg.fill("#q", "kuota")
    assert pg.locator('nav a[href="#providers"]').count() == 1
    pg.keyboard.press("Escape")
    pg.click('nav a[href="#graph"]')
    pg.evaluate("document.fonts.ready")
    assert pg.locator(".edges g").count() == pg.locator(".neighbor:visible").count()
    assert pg.locator(".ring b").inner_text() == "24"
    assert sum(map(int, pg.locator(".composition li b").all_inner_texts())) == 24
    pg.locator("[data-id]").first.click()
    pg.select_option("#center", "routing")
    shot("graph")

    pg.locator('[data-select="handoff"]').click()
    pg.locator(".more").first.click()
    assert pg.locator(".shore.in .neighbor:visible").count() > 5
    pg.locator(".more").first.click()
    go("architecture")
    assert pg.locator(".schematic").count() == 2
    go("prompts")
    shot("prompts")
    assert pg.locator(".prompt").count() == 6
    pg.locator(".edit").first.click()
    pg.locator(".custom input").first.fill("Hitung biaya <contoh>")
    assert "Hitung biaya <contoh>" in pg.locator("blockquote").first.inner_text()
    pg.locator(".copy").first.click()
    pg.locator("#toast").get_by_text("Teks disalin", exact=False).wait_for()
    pg.locator("#theme").click()
    shot("dark")
    pg.locator("#theme").click()
    pg.reload()
    for w in [1024, 900, 768, 390, 320]:
        narrow(w)
        go("home")
        fits()
        if w == 390:
            shot("small")
            pg.click("#menu")
            pg.keyboard.press("Escape")
            assert pg.evaluate("document.activeElement.id==='menu'")
        for d in docs():
            go(d["id"])
            assert pg.locator("article h1").count() == 1, d["id"]
            fits()
            if d["id"] == "prompts" and w == 390:
                shot("mini")
        go("graph")
        fits()
        for i in pg.locator("#center option").evaluate_all("os=>os.map(o=>o.value)"):
            pg.select_option("#center", i)
            fits()
    assert not errors, errors
    print("OK 168 modes, 24 articles at 5 widths, keyboard, menu, navigation, prompts, graph")
    b.close()
tmp.cleanup()
