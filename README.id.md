# TRINITY

[English](README.md) · [Panduan teknis](docs/guide.md) · [Skill mandiri](skills/trinity-planner/SKILL.md) · [Pustaka panduan](src/trinity_planner/guides)

TRINITY membantu Anda memilih pembagian kerja antara Antigravity, Claude Code, Codex dan penyedia lain. Misalnya, Anda ingin mengerjakan proposal saat hanya dua AI tersedia. Satu AI menyusun draf, sedangkan AI kedua memeriksa angka dari data asli. Jika kuota habis, TRINITY menyarankan alur pengganti.

![Pustaka prompt dalam dashboard](docs/prompts.png)

## Jalankan dari salinan repositori

Gunakan Python 3.11 atau lebih baru. Unduh [ZIP repositori](https://github.com/Faiz7557/trinity/archive/refs/heads/main.zip), ekstrak, lalu buka terminal di folder yang memuat `pyproject.toml`. Buat virtual environment dengan `python -m venv .venv`. Aktifkan melalui `.venv\Scripts\Activate.ps1` di PowerShell atau `source .venv/bin/activate` di macOS dan Linux.

```sh
python -m pip install .
trinity-ai doctor
trinity-ai dashboard
```

Buka `dashboard.html`. Dashboard berjalan lokal. Instalasi awal mungkin perlu internet untuk mengunduh dependensi. Anda boleh memakai [skill](skills/trinity-planner/SKILL.md) secara manual tanpa Python.

## Mulai dari dua AI

```sh
trinity-ai init --providers claude codex
trinity-ai plan business complex --only claude codex
trinity-ai brief business complex --only claude codex
```

`init` cukup sekali. Periksa izin penggunaan data serta kuota di aplikasi resminya. Jalankan `trinity-ai mark claude exhausted --hours 2` bila kuota Claude habis. Jalankan rencana lagi dan perhatikan perubahan peran. Durasi dua jam hanya masa berlaku catatan lokal.

Mode `--only` mempertimbangkan AI yang Anda sebutkan meski aplikasinya tidak terdeteksi. Untuk keputusan yang mewajibkan konfirmasi, catat status melalui `mark` dan gunakan `--strict`. Mode tersebut mengeluarkan status unknown dari perencanaan.

## Panggil dari aplikasi lain

- Tinjau lokasi tujuan dengan `trinity-ai skill install codex`. Ganti host dengan `claude` atau `agy` sesuai kebutuhan.
- Baca isi skill sebelum menyetujui pemasangan dengan `--apply`. Buka sesi baru, lalu minta “Gunakan trinity-planner untuk membagi tugas ini”.
- Untuk membatalkan, jalankan `trinity-ai skill remove codex` dan periksa target sebelum menambahkan `--apply`.
- Untuk memakai pustaka di Obsidian, jalankan `trinity-ai export pustaka` dan buka `pustaka/vault`.

## Batas operasional

TRINITY menyusun rekomendasi dan instruksi serah terima. Anda tetap mengatur eksekusi di host dan menentukan data yang boleh dibagikan. Tidak ada pembacaan kredensial, pembelian kredit atau pemanggilan AI otomatis.

Profil dan status disimpan di `~/.trinity-planner`. Dashboard biasa memakai contoh bawaan. Ekspor `--profile` menyertakan nama dan label paket pengguna. Simpan ekspor itu secara privat. Pelajari [kebijakan keamanan](SECURITY.md) dan [pengaturan MCP opsional](docs/mcp.md).

## Lisensi

Kode dan dokumentasi TRINITY menggunakan [lisensi MIT](LICENSE). Setiap font tetap mengikuti [lisensinya masing-masing](THIRD_PARTY.md).
