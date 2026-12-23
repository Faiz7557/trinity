# Mulai dari satu tugas

Anda hanya punya Claude Code dan Codex. Keduanya boleh membaca contoh data, tetapi hanya satu yang boleh menyunting hasil.

1. Jalankan `trinity-ai plan code complex --only claude codex`. Pada profil bawaan, Codex memegang hasil dan Claude memeriksa ulang.
2. Gunakan `trinity-ai brief code complex --only claude codex` untuk mendapatkan panduan dan format serah terima. Periksa akses akun dan alat sebelum mulai.
3. Jika kuota Claude habis, jalankan `trinity-ai mark claude exhausted --hours 2` lalu ulangi rencana. Anda mendapat satu penulis dan satu tahap cek mandiri.
4. Untuk berhenti mempercayai perkiraan instalasi, tambahkan `--strict`. Konfirmasikan penyedia yang tersedia dengan `trinity-ai mark codex ready`.

Semua perintah ini bekerja secara lokal. TRINITY menghasilkan rencana dan instruksi. Eksekusi dilakukan pada aplikasi yang Anda pilih. Tidak ada akses akun atau pengiriman prompt ke model dari CLI.

## Lanjutkan

[[routing]] · [[access]] · [[providers]] · [[privacy]]
