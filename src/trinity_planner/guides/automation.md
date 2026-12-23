# Otomasi dan produktivitas

**Contoh tugas.** Buat otomasi untuk mengindeks catatan Markdown tanpa mengubah sumber. Batasi input, output dan izin.

## Langkah kerja

1. Definisikan trigger, kondisi berhenti, penanganan error dan dry-run. Buat fixture tanpa data sensitif dan kunci daftar ekstensi yang diizinkan.
2. Pisahkan tahap validasi, pembuatan hasil sementara dan penerapan. Tolak path di luar akar yang diizinkan. Gunakan pencatatan minimal dan jangan merekam isi dokumen.
3. Reviewer menjalankan dua kali, mencoba input rusak dan mensimulasikan kegagalan di tengah tulis. Pekerja tambahan memeriksa cara pemulihan.

## Uji konkret

Dua kali eksekusi pada input identik harus memberi jumlah ID dan tautan sama. Jika satu tautan rusak, build harus berhenti sebelum menerbitkan indeks baru.

## Kriteria selesai

Dokumentasikan izin, exit code, bukti idempotensi dan prosedur rollback. Aktivasi scheduler atau pengiriman eksternal memerlukan persetujuan.

## Prompt untuk memulai

> Buat otomasi untuk mengindeks catatan Markdown tanpa mengubah sumber. Batasi input, output dan izin. Mulai dari bukti minimum yang tersedia. Definisikan trigger, kondisi berhenti, penanganan error dan dry-run. Buat fixture tanpa data sensitif dan kunci daftar ekstensi yang diizinkan. Kembalikan hasil dan pemeriksaan yang benar-benar dilakukan. Jika bekerja sendiri, lakukan pemeriksaan ulang dari input asli pada tahap terpisah. Jika ada dua AI, sisakan satu untuk review. Tambahkan pekerja ketiga hanya untuk cabang independen.

Gunakan `trinity-ai brief automation complex`. Saat reviewer kehabisan kuota, beri tanda belum direview dan lanjutkan pemeriksaan deterministik yang tersedia.

## Lanjutkan

[[handoff]] · [[evaluation]] · [[prompts]]
