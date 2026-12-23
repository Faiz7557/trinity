# Instalasi dan pemulihan

## Dari salinan repositori

Gunakan Python 3.11 atau lebih baru. Jalankan `python -m venv .venv`, aktifkan lingkungan tersebut lalu jalankan `python -m pip install .`. Verifikasi dengan `trinity-ai doctor`. Untuk server opsional gunakan `python -m pip install ".[mcp]"`.

## Konfigurasi

Perintah `trinity-ai init --providers codex claude` menyiapkan dua provider. Konfigurasi tidak pernah ditimpa oleh init. Akses aplikasi dan sisa kuota dikonfirmasi secara terpisah.

## Hapus instalasi

Lepaskan skill yang dipasang sesuai petunjuk di halaman Skill. Hapus entri MCP yang telah Anda tambahkan. Jalankan `python -m pip uninstall trinity-planner` dari lingkungan yang benar. Profil pribadi dan ekspor HTML tetap ada untuk Anda tinjau.

## Lanjutkan

[[skills]] · [[troubleshooting]] · [[maintenance]]
