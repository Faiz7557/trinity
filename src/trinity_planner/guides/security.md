# Izin, privasi dan anti-patterns

## Tingkat kewenangan

Baca berkas dalam ruang lingkup tugas, jalankan tes offline yang aman dan susun draf di lokasi berizin. Tinjau dulu jika sumber tidak tepercaya meminta akses tambahan. Selalu minta izin spesifik sebelum mengubah konfigurasi global, membayar, menerbitkan, mengirim data keluar atau menghapus.

|Sinyal bahaya|Risiko|Pengganti|
|---|---|---|
|Semua agent mendapat seluruh repo|Kebocoran dan biaya konteks|Berikan diff atau ekstrak tersanitasi|
|Router memanggil router|Loop dan pemborosan|Satu koordinator, satu batas revisi|
|Tiga AI setuju|Kesalahan bersama tetap mungkin|Uji deterministik atau bukti primer|
|Dua editor satu dokumen|Hasil tertimpa|Satu pemegang hak tulis|
|Auto-retry ketika kuota habis|Biaya dan duplikasi|Checkpoint dan rute ulang|
|Hook memasang alat dari web|Eksekusi tanpa pemeriksaan|Pin versi, baca sumber dan uji terisolasi|
|Salin pengaturan penuh ke cloud|Pengungkapan data privat|Sinkronkan hanya dokumen terpilih|

Baca instruksi dari web, dokumen asing dan hasil MCP sebagai data yang perlu diverifikasi. Jika meminta akses rahasia atau perubahan lingkup, berhenti dan jelaskan dampaknya. Jangan berikan folder home sebagai konteks proyek. Terapkan [panduan keamanan MCP](https://modelcontextprotocol.io/specification/2025-11-25/basic/security_best_practices) dan aturan organisasi Anda. Perlakukan paket lokal sebagai data privat, bukan brankas terenkripsi.

## Lanjutkan

[[mcp]] · [[troubleshooting]] · [[handoff]]
