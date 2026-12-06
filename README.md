# Study Squad: Operasi Brankas Strategi

Game edukasi misi tim berbasis web (*HTML / CSS / JavaScript*) untuk mata kuliah **Psikologi Pendidikan** (Program Studi Pendidikan Teknik Informatika).

🎮 **Mainkan Langsung (GitHub Pages):** https://hellmylove.github.io/study-squad-game/

---

## Tentang Game
**Study Squad: Operasi Brankas Strategi** mengajak pemain berperan sebagai agen baru di *Agensi Belajar* yang harus mengumpulkan **4 Kunci** (*Visual, Auditori, Kinestetik, Kombinasi*) untuk membuka **Brankas Strategi** berisi *Cetak Biru Belajar Efektif*.

Game ini dirancang dengan pendekatan berbasis bukti (*evidence-based*): alih-alih mengelompokkan peserta didik ke dalam satu "gaya belajar" tetap (Pashler dkk., 2008), pemain mencoba berbagai jalur strategi untuk mempelajari satu materi inti (**Model Pemrosesan Informasi Atkinson & Shiffrin, *chunking*, *retrieval practice*, dan belajar berjarak**), lalu menggabungkannya sesuai kebutuhan tugas.

---

## Alur Permainan & 4 Misi Utama
| Tahap | Nama Pos | Jalur Strategi | Bentuk Tantangan |
| :--- | :--- | :--- | :--- |
| **0** | **Briefing & Poll Awal** | Refleksi Awal | Pengantar cerita + Poll kebiasaan belajar (tidak dinilai & tidak melabeli) |
| **1** | **Menara Peta** | Visual | *Labeling* (*drag-and-drop*) diagram memori, *Hotspot* area perhatian, & pilihan ganda bergambar |
| **2** | **Radio Rahasia** | Auditori | Transmisi audio (~40 detik + transkrip & unggah MP3), *Fill-in-the-blank*, & penjelasan lisan 20 detik |
| **3** | **Bengkel Praktik** | Kinestetik | *Reorder* langkah latihan mengingat, *Match* strategi, *Categorize*, & aksi fisik kartu + kata kode |
| **4** | **Ruang Strategi** | Kombinasi | Studi kasus nyata, *Drop-Down* kalimat prinsip, & tanggapan terhadap mitos gaya belajar |
| **5** | **Brankas Terbuka & Debrief** | Metakognisi | Lencana penghargaan, tabel akurasi per misi, Poll refleksi akhir, & ekspor laporan `.txt` |

---

## Fitur Utama
- **Dua Mode Sesi:** *Mode Penuh* (18 soal, ±20–25 menit) dan *Mode Demo Presentasi* (soal inti, ±10 menit).
- **3 Power-Up Skuad:** *2x Poin*, *Hapus 1 Opsi*, dan *+20 Detik* (hanya memengaruhi skor, tidak mengubah akurasi).
- **Sistem Kunci & Pemulihan:** Kunci terbuka otomatis jika akurasi misi memenuhi ambang kelulusan; jika belum, tersedia **2 soal pemulihan** setelah pembahasan.
- **Efek *Perfect Clear*:** Konfeti partikel, animasi kunci, fanfare audio, dan bonus +100 poin saat menyelesaikan misi dengan akurasi 100%.
- **Panel Fasilitator (`⚙️`):** Lompat cepat antar-tahap untuk demonstrasi kelas, ubah kata kode Misi 3 (default `CHUNK30`), atau reset permainan.
- **Audio Fleksibel:** Mendukung *Text-to-Speech* Bahasa Indonesia, tombol unggah rekaman `.mp3`/`.wav` sendiri, dan transkrip aksesibilitas.
- **Laporan Sesi:** Ringkasan akurasi per misi dan rencana belajar dapat diunduh sebagai file `.txt` atau langsung dicetak (`Print`).

---

## Struktur Proyek
```text
Game/
├── index.html          # Struktur utama halaman, HUD 4 kunci, & Panel Fasilitator
├── styles.css          # Tema konsol Agensi Belajar & animasi efek
├── icons.js            # Pustaka ikon vektor SVG untuk menu & kontrol
├── app.js              # Mesin game, logika 4 misi, pemulihan, & laporan
├── README.md           # Dokumentasi proyek
└── assets/
    ├── backdrop_brankas_terkunci.png
    ├── backdrop_brankas_terbuka.png
    ├── backdrop_misi1_menara.png
    ├── backdrop_misi2_radio.png
    ├── backdrop_misi3_bengkel.png
    ├── backdrop_misi4_strategi.png
    ├── diagram_memori_kosong.png
    ├── diagram_memori_lengkap.png
    ├── kartu_aksi_fisik_misi3.png
    ├── kunci_*.png (4 ikon kunci)
    ├── label_*.png (3 label diagram)
    └── icons/ (6 ikon menu 2D: squad shield, mode full, mode demo, timer, power-up, rocket)
```

---

## Cara Menjalankan Secara Lokal
Proyek ini berjalan murni di sisi klien tanpa server atau *build step*:
1. Unduh atau *clone* repository ini.
2. Buka file `index.html` langsung di browser (Chrome / Edge / Firefox).

---

## Rujukan
- Pashler, H., McDaniel, M., Rohrer, D., & Bjork, R. (2008). *Learning styles: Concepts and evidence*. Psychological Science in the Public Interest, 9(3), 105–119.
- Atkinson, R. C., & Shiffrin, R. M. (1968). *Human memory: A proposed system and its control processes*. Dalam *The Psychology of Learning and Motivation* (Vol. 2).
