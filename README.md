# BelajarPas — Kuis Gaya Belajar

Kuis 8 pertanyaan untuk siswa SMA dan mahasiswa. Hasilnya: gaya belajar dominan (visual, auditori, atau kinestetik), ringkasan skor, dan 3 tips belajar.

Tanpa login, tanpa backend, tanpa database. Data nama dan email hanya simulasi dan disimpan di memori browser selama halaman terbuka.

## Struktur

```
belajarpas/
├── index.html   # struktur 4 layar: landing, kuis, form, hasil
├── style.css    # tampilan responsif (HP dan desktop)
├── script.js    # data soal, skor, validasi form, hasil
├── README.md
├── package.json
└── belajar.png
```

## Menjalankan

Buka folder di VS Code, lalu klik kanan `index.html` dan pilih **Open with Live Server** (atau buka file langsung di browser).

## Push ke GitHub

```bash
git init
git add .
git commit -m "BelajarPas: kuis gaya belajar"
git branch -M main
git remote add origin https://github.com/USERNAME/belajarpas.git
git push -u origin main
```

## Deploy ke Netlify

- **Drag and drop:** buka app.netlify.com, lalu seret folder `belajarpas` ke area deploy.
- **Dari GitHub:** *Add new site → Import an existing project*, pilih repo. Kosongkan Build command, dan isi Publish directory dengan `.`

## Aturan skor

Setiap jawaban menambah 1 poin ke gaya yang dipilih. Gaya dengan skor tertinggi menang. Jika seri, pemenangnya adalah gaya seri yang dipilih paling akhir; jika masih sama, urutannya Visual, Auditori, lalu Kinestetik.
