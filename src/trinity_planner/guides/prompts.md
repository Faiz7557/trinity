# Prompt siap pakai

Salin satu blok. Ganti bagian dalam kurung siku. Gunakan data minimum yang sudah disetujui.

## Koordinator

> Gunakan TRINITY untuk [tujuan]. Yang tersedia [daftar dan batas]. Tentukan tes penerimaan lebih dulu. Pilih jumlah AI minimum. Sebutkan pemilik, batas tulis, bukti yang boleh dibagikan dan kondisi berhenti. Jika bisa selesai dengan satu tes, kerjakan secara lokal. Jangan mengirim data keluar.

## Pekerja

> Kerjakan hanya [ID] pada [input versi]. Tulis hanya ke [lokasi]. Laporkan hasil, uji yang Anda jalankan, bukti mentah yang aman, asumsi dan satu ketidakpastian. Bila akses gagal simpan checkpoint dan berhenti. Jangan memanggil agent lain.

## Reviewer independen

> Dari [input awal] dan [rubrik], bangun jawaban pembanding sebelum melihat draf. Coba satu kasus ekstrem dan satu asumsi yang bisa membatalkan kesimpulan. Laporkan temuan menurut dampak, lokasi, reproduksi dan koreksi minimum. Jangan mengubah sumber.

## Satu AI yang tersisa

> Mulai tahap cek baru dari rubrik dan input ini. Turunkan hasil tanpa bergantung pada kesimpulan sebelumnya. Gunakan alat deterministik bila ada. Pisahkan hasil yang dapat direproduksi dari bagian yang masih memerlukan pemeriksa eksternal.

## Pemulihan

> Lanjutkan [ID] dari checkpoint [versi]. Sebutkan bagian yang sudah lolos dan yang kedaluwarsa. Kerjakan hanya langkah berikut yang belum diverifikasi. Jangan mengulang pengiriman, instalasi atau perubahan berkas yang mungkin sudah berhasil.

## Sintesis

> Cocokkan klaim dan bukti per baris. Tandai konflik yang tidak selesai, pilih hasil menurut bukti terkuat dan jelaskan alasannya. Kembalikan satu draf final, daftar tes yang benar-benar dijalankan dan keterbatasan.

## Lanjutkan

[[handoff]] · [[workflow]] · [[evaluation]]
