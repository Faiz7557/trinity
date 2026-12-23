# Software engineering

**Contoh tugas.** Perbaiki ekspor CSV yang gagal pada nama berisi koma. Pertahankan kontrak kolom dan encoding.

## Langkah kerja

1. Bekukan sampel, identifikasi tes yang gagal, catat versi runtime dan perintah reproduksi. Jangan menulis ulang modul sebelum ada kasus gagal.
2. Perbaiki jalur terkecil. Uji koma, tanda kutip, baris baru dan string kosong dengan parser terpisah. Bandingkan jumlah kolom dan nilai setelah round-trip.
3. Reviewer membaca diff dan membuat tes regresi dari kontrak. Pekerja paralel boleh memeriksa kompatibilitas tanpa mengubah file utama.

## Uji konkret

Gunakan [Git worktree](https://git-scm.com/docs/git-worktree) melalui `git worktree add -b review/csv ../csv-review HEAD` hanya jika repo Git bersih dan pembuatan branch diizinkan. Perubahan belum di-commit tidak ikut. Untuk repo non-Git gunakan fixture terisolasi.

## Kriteria selesai

Nama A, B harus dibaca kembali sebagai satu nilai. Laporkan tes gagal sebelum, tes lulus sesudah dan celah yang belum teruji.

## Prompt untuk memulai

> Perbaiki ekspor CSV yang gagal pada nama berisi koma. Pertahankan kontrak kolom dan encoding. Mulai dari bukti minimum yang tersedia. Bekukan sampel, identifikasi tes yang gagal, catat versi runtime dan perintah reproduksi. Jangan menulis ulang modul sebelum ada kasus gagal. Kembalikan hasil dan pemeriksaan yang benar-benar dilakukan. Jika bekerja sendiri, lakukan pemeriksaan ulang dari input asli pada tahap terpisah. Jika ada dua AI, sisakan satu untuk review. Tambahkan pekerja ketiga hanya untuk cabang independen.

Gunakan `trinity-ai brief code complex`. Saat reviewer kehabisan kuota, beri tanda belum direview dan lanjutkan pemeriksaan deterministik yang tersedia.

## Lanjutkan

[[handoff]] · [[evaluation]] · [[prompts]]
