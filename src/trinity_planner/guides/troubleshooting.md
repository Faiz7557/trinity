# Pemulihan saat alur berhenti

|Gejala|Langkah pemeriksaan|
|---|---|
|Perintah tidak ditemukan|Aktifkan lingkungan Python yang benar dan coba python -m trinity_planner doctor.|
|Status unknown|Konfirmasi akses resmi lalu gunakan mark.|
|Tidak ada kandidat|Periksa enabled, domains, status dan filter. Kode keluar 3 berarti pekerjaan ditunda.|
|Hanya satu AI|Pisahkan tahap tes. Jangan menyebutnya review independen.|
|Dashboard berbeda dari CLI|Dashboard adalah simulasi. Cek apakah Anda memakai ekspor profil dan apakah ada status sementara.|
|Skill sudah ada|Bandingkan isi sebelum memutuskan langkah berikutnya. Jangan menimpa modifikasi lokal.|
|MCP tidak ditemukan|Periksa ekstra mcp dan jalur interpreter absolut.|

Jika suatu tindakan mungkin sudah terjadi, periksa bukti terlebih dahulu. Hindari mengirim ulang atau menjalankan perubahan berkali-kali.

## Lanjutkan

[[providers]] · [[deployment]] · [[handoff]]
