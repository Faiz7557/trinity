# Arsitektur dan pemilihan alur

## Jalur data

    Permintaan dari host atau terminal
       │
       ├── Cari referensi ──► indeks ──► satu halaman SOP
       │                          ▲
       │                    build dari vault
       │                          │
       ├── Rencana tugas          └──► handbook, graph, HTML
       │      ├── paket dan kompetensi dari config.json
       │      ├── deteksi aplikasi lokal
       │      └── catatan sementara dari status.json
       │               ↓
       │         Pemilik dan penguji
       │               ↓
       │        Brief dan checkpoint
       │               ↓
       │       Eksekusi oleh host berizin
       │               ↓
       └── Evaluasi manual ──► usulan ──► review dan backup

Jalur CLI membaca kondisi lokal setiap pemanggilan. HTML memakai salinan registri saat build. MCP hanya menyajikan halaman nonpersonal. Perubahan pada tampilan atau MCP tidak memberi hak menjalankan tugas. Berkas brief dihasilkan pada stdout dan tidak disimpan otomatis.

## Pohon keputusan praktis

    Apakah ada data yang tidak boleh keluar?
    ├─ Ya → gunakan hanya alat yang diizinkan atau ekstrak anonim
    └─ Tidak → periksa kandidat yang punya alat untuk tugas ini
               ├─ 0 → simpan checkpoint dan tunda
               ├─ 1 → satu penulis dan tes deterministik terpisah
               └─ 2 atau lebih → perlu verifikasi kedua?
                   ├─ Tidak → simple
                   └─ Ya → ada dua cabang independen dan tiga AI?
                       ├─ Tidak → complex
                       └─ Ya → parallel

## Rencana dan eksekusi

Satu brief mengikat peran dan tes penerimaan. Sebagai contoh, Codex menghasilkan diff lokal, Claude Code memeriksa kontrak lewat salinan diff yang diizinkan, Antigravity menilai bukti visual di lingkungan yang diberi akses. Jika yang tersisa hanya Claude Code dan Codex, satukan pembuktian visual dengan pekerjaan pemilik selama alat tersedia. Jika tidak ada alat render, laporkan celah tersebut. Jangan mengklaim uji visual hanya karena sebuah model tersedia.

Pilih panduan domain di bawah. Untuk evaluasi lintas domain, tetapkan satu domain utama dan gunakan SOP kedua hanya untuk kriteria penerimaan yang kurang.

## Lanjutkan

[[code]] · [[research]] · [[data]] · [[business]] · [[creative]] · [[knowledge]] · [[automation]]
