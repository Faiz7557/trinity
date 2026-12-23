# Orkestrasi dan batas hak tulis

## Empat pola kerja

- **Solo** untuk koreksi kecil. Satu agent mengerjakan dan menyertakan hasil uji yang dapat dijalankan ulang.
- **Estafet** untuk dependensi. Peneliti mengunci kumpulan bukti, analis menghitung, pemilik menulis. Revisi asumsi membatalkan hanya hasil yang bergantung padanya.
- **Paralel** untuk bagian yang tidak saling menulis. Tetapkan input beku, ID tugas, waktu berhenti dan output masing-masing. Pemilik menggabungkan setelah validasi. [Studi kasus Anthropic](https://www.anthropic.com/research/multi-agent-research-system) menyoroti biaya koordinasi dan konteks terpisah.
- **Koordinator** untuk tugas bercabang. Peta dependensi sederhana lebih aman daripada komunikasi bebas. Pekerja tidak mendelegasikan ulang. Simpan status pending, running, blocked, verified atau rejected per bagian.

## Protokol eksekusi adaptif

1. Baca tujuan dan larangan. Jika sebuah izin diperlukan, siapkan draf lokal sambil menunggu. Hindari tindakan yang sulit dibatalkan.
2. Jalankan plan atau brief. Pilih prosedur domain dan tetapkan checkpoint. Untuk tugas aman, host boleh menyelesaikan bagian lokal sesuai izin. Hanya gunakan agent lain bila mekanisme resmi, otorisasi, dan ruang lingkup data mendukungnya.
3. Periksa status sebelum tiap serah terima. Bila ada error akses, batasi ke bukti yang dapat dibaca. Bila kuota habis, catat status dan hitung ulang kandidat. Bila dua agent memblokir file sama, hentikan penulis kedua.
4. Verifikator menguji kriteria yang ditetapkan di awal dan menyertakan bukti. Pemilik menerima, menolak, atau meminta satu revisi spesifik. Ketidaksepakatan diselesaikan melalui uji atau sumber primer.
5. Setelah selesai, simpan metrik minim data dan tinjau apakah kerja paralel sepadan. Jangan menyimpan prompt lengkap sebagai memori default.

Pada sistem ini tahap perencanaan, pencarian dan pembuatan brief dapat berjalan lokal. Pengiriman tugas, pergantian akun dan eksekusi lintas layanan tidak diaktifkan. Orkestrasi otonom lintas provider tetap eksperimental sampai ada adapter teruji dan otorisasi yang sesuai.

## Lanjutkan

[[routing]] · [[handoff]] · [[prompts]] · [[security]]
