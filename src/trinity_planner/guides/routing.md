# Pilih peran dan jumlah AI

Pertanyaan pertama adalah apakah tugas dapat diuji dengan murah. Satu pemeriksaan deterministik sering lebih berguna daripada pendapat tambahan. Ini kebijakan lokal yang dapat diubah. Studi [koordinasi](https://arxiv.org/abs/2512.08296) menunjukkan hasil bergantung pada bentuk tugas. [Taksonomi kegagalan](https://arxiv.org/abs/2503.13657) memberi alasan untuk memisahkan spesifikasi, koordinasi, dan verifikasi.

## Pohon keputusan

1. Jika melibatkan biaya, pengiriman, konfigurasi global atau operasi destruktif, tandai `--risk`. Kerjakan analisis aman dahulu. Persetujuan diperlukan sebelum efek samping.
2. Singkirkan provider nonaktif, tanpa domain, tidak tersedia atau habis. Pilih hanya yang diizinkan menerima data. Gunakan `--only` untuk membatasi daftar dan `--exclude` untuk mengecualikan provider.
3. Untuk koreksi kecil dengan tes jelas gunakan `simple`. Untuk klaim yang harus diuji gunakan `complex`. Untuk cabang independen dengan bukti terpisah gunakan `parallel`. Ketergantungan berurutan tetap dikerjakan bergantian.
4. Di dalam kelompok kandidat, dahulukan kuota normal atau belum diketahui, lalu kecocokan focus, lalu urutan registri. Konfirmasi status unknown lebih dahulu. Kandidat low hanya memimpin ketika tidak ada alternatif. Reviewer memerlukan review=true.
5. Pemilik hasil memegang satu-satunya salinan final yang dapat ditulis. Reviewer mengembalikan temuan dan cara reproduksi. Pekerja tambahan hanya membuat bukti di lokasi terpisah.

## Matriks tugas kode dengan permintaan parallel

|Tersedia|Pemilik|Bukti terpisah|Pemeriksa|
|---|---|---|---|
|Semua|Codex|Claude Code|Antigravity|
|Antigravity dan Claude|Antigravity|Pemilik|Claude Code|
|Antigravity dan Codex|Codex|Pemilik|Antigravity|
|Claude dan Codex|Codex|Pemilik|Claude Code|
|Hanya satu|AI tersisa|Pemilik|Sesi cek terpisah|
|Tidak ada|Tunda|Checkpoint lokal|Manusia|

Matriks memakai preferensi awal, kondisi tanpa low dan semua kapabilitas tersedia. Jika Antigravity tidak bisa menjalankan tes, berikan log yang disanitasi atau pilih reviewer lain. Dua antarmuka bisa menggunakan model dasar serupa sehingga review lintas produk tidak menjamin independensi.

## Contoh penghematan

Jangan meminta ketiga AI menulis laporan penuh. Bagikan satu daftar klaim. Minta satu pihak menghitung, satu pihak mencari bukti kontra, dan pemilik menyusun hasil. Bila satu kesalahan tetap muncul setelah satu koreksi, hentikan loop dan kirim contoh minimal kepada pengguna. Ini batas proses yang disarankan, bukan batas produk.

## Lanjutkan

[[providers]] · [[handoff]] · [[evaluation]]
