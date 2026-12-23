# Paket, kemampuan dan kuota

## Mulai dari hak akses yang benar

Paket berlangganan, hak API, alat, model dan kuota bisa berbeda. Verifikasi di antarmuka resmi. Jangan menganggap biaya aplikasi mencakup panggilan API. Label plan hanya keterangan untuk manusia.

- `trinity-ai init --interactive` membuat profil. Ubah daftar domains dan focus sesuai hasil uji. Profil yang diubah membatalkan status sementara provider itu.
- `trinity-ai status` menunjukkan deteksi perintah dan catatan manual. Tidak ada pembacaan login, kredensial, token atau sisa kuota otomatis.
- `ready` berarti Anda mengonfirmasi akses. `unknown` memerlukan pengecekan. `low` hanya memimpin bila tidak ada kandidat lain. `offline` dan `exhausted` dikeluarkan dari rute.
- `trinity-ai mark agy offline --hours 1` menyimpan catatan selama satu jam, bukan prediksi reset resmi. Nilai bawaan empat jam. Gunakan `--strict` untuk menghindari status yang belum dikonfirmasi.

## Saat paket berubah

Nonaktifkan penyedia bila hak akses tidak jelas. Perbarui plan, domains, focus dan review. Coba data sintetis dan satu pemeriksaan yang bisa diulang sebelum memakai masukan nyata. Model yang dapat diakses lewat dua produk belum tentu memberikan dua opini independen.

## Lanjutkan

[[routing]] · [[maintenance]] · [[sources]]
