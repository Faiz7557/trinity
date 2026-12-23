# Akses dari proyek lain

## Dari terminal

Setelah pemasangan di lingkungan Python yang aktif, jalankan `trinity-ai status` dari direktori mana pun. Jika launcher tidak ditemukan, gunakan `python -m trinity_planner status` dengan interpreter yang sama. Profil disimpan di `~/.trinity-planner` kecuali lokasi absolut lain dipilih melalui TRINITY_HOME.

## Dari aplikasi AI

Gunakan skill trinity-planner jika sudah dipasang pada aplikasi. Pastikan host dapat menjalankan CLI di lingkungan tersebut. Jika akses tidak tersedia, gunakan prosedur manual pada SKILL.md. Antarmuka web dan komputer kedua tidak otomatis mewarisi file lokal.

## Dari browser

Jalankan `trinity-ai dashboard --output demo.html` kemudian buka file itu. Perintah menolak menimpa file lama. Dashboard standar memakai tiga provider contoh. Opsi `--profile` menambahkan profil aktif. Jaga agar ekspor itu tetap pribadi.

## Lanjutkan

[[skills]] · [[deployment]] · [[privacy]]
