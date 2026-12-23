# Data dan engineering

**Contoh tugas.** Hitung energi listrik dari seri daya. Kunci skema, satuan, zona waktu, aturan interval serta kebijakan data hilang.

## Langkah kerja

1. Profilkan jumlah baris, null dan duplikasi ID. Simpan input read-only. Catat versi data, pustaka dan seed bila melakukan pemodelan.
2. Pisahkan transformasi dan evaluasi. Untuk data temporal gunakan pemisahan waktu sebelum fitting. Hindari data leakage dari masa depan.
3. Pemeriksa menghitung satu sampel secara manual dan menguji batas. Pekerja terpisah meninjau outlier dan bias sampling.

## Uji konkret

Daya konstan 2 kW selama 30 menit menghasilkan 1 kWh. Jika dua baris mewakili interval yang sama, hentikan agregasi sampai ada aturan deduplikasi.

## Kriteria selesai

Sertakan tabel satuan, rekonsiliasi jumlah baris dan cara reproduksi. Bila input waktu ambigu jangan menyatakan angka final.

## Prompt untuk memulai

> Hitung energi listrik dari seri daya. Kunci skema, satuan, zona waktu, aturan interval serta kebijakan data hilang. Mulai dari bukti minimum yang tersedia. Profilkan jumlah baris, null dan duplikasi ID. Simpan input read-only. Catat versi data, pustaka dan seed bila melakukan pemodelan. Kembalikan hasil dan pemeriksaan yang benar-benar dilakukan. Jika bekerja sendiri, lakukan pemeriksaan ulang dari input asli pada tahap terpisah. Jika ada dua AI, sisakan satu untuk review. Tambahkan pekerja ketiga hanya untuk cabang independen.

Gunakan `trinity-ai brief data complex`. Saat reviewer kehabisan kuota, beri tanda belum direview dan lanjutkan pemeriksaan deterministik yang tersedia.

## Lanjutkan

[[handoff]] · [[evaluation]] · [[prompts]]
