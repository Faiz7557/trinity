# Serah terima tanpa kehilangan konteks

Perlakukan perpindahan AI seperti pergantian pemilik pekerjaan. Simpan keputusan yang dapat diaudit dan bukti yang diperlukan. Hindari menyertakan seluruh riwayat percakapan.

## Paket minimum

- Tetapkan tujuan terukur, larangan dan definisi selesai. Cantumkan versi input serta lokasi yang boleh diakses.
- Catat keputusan terdahulu dan alasan singkat yang dapat dibuktikan. Bedakan fakta, asumsi, masalah terbuka, dan hasil yang belum diuji.
- Berikan bukti terkecil yang cukup. Untuk kode, gunakan diff dan tes gagal. Untuk penelitian, sertakan klaim, sumber dan lokasi bukti. Untuk bisnis, sertakan angka dasar, mata uang, periode dan rumus.
- Akhiri dengan satu tindakan berikut, pemegang hak tulis dan batas berhenti. Saat sesi baru dimulai minta penerima mengulang tujuan dan menyebutkan bukti yang hilang.

## Contoh checkpoint

`BC-04 • revisi 3 • internal • penulis Claude • reviewer Codex`

Tujuan memeriksa margin tahun pertama. Pendapatan 120 juta rupiah dan biaya langsung 72 juta. CAC 12 juta sudah tercantum pada biaya pemasaran, di luar biaya langsung. Margin kotor 40%. Kontribusi setelah CAC 30%. Konflik tersisa adalah apakah juri menginginkan margin kotor atau kontribusi. Reviewer harus menghitung ulang dari tiga angka sumber, menandai definisi di slide 4, dan tidak mengubah workbook.

## Progressive disclosure

Mulai dari indeks, pilih satu SOP dan satu dokumen bukti. Minta detail hanya ketika tugas membutuhkannya. Bila tersedia tiga AI, jangan mengirim kesimpulan awal kepada pemeriksa sebelum ia menjalankan uji sendiri. Gunakan `trinity-ai read handoff` pada direktori privat proyek. [Praktik context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) mendukung pemilihan konteks relevan dan catatan ringkas.

## Lanjutkan

[[workflow]] · [[security]] · [[prompts]]
