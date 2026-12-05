UNDANGAN DIGITAL ERISA & YOGI
==============================

STRUKTUR FOLDER
undangan-erisa-yogi/
  index.html
  style.css
  script.js
  README.txt
  images/
    cover.jpg
    erisa.jpg
    yogi.jpg
    prewed-1.jpg
    prewed-2.jpg
    prewed-3.jpg
    prewed-4.jpg
  music/
    wedding.mp3

CARA MENJALANKAN
1. Ekstrak folder project.
2. Buka folder di Visual Studio Code.
3. Masukkan foto ke folder images dan musik MP3 ke folder music.
4. Pastikan nama file sama persis seperti struktur di atas.
5. Install extension Live Server di VS Code.
6. Klik kanan index.html > Open with Live Server.

DATA YANG PERLU DICEK SEBELUM DIPUBLIKASIKAN
- Ganti semua foto contoh dengan foto prewedding asli.
- Ganti music/wedding.mp3 dengan musik yang Anda punya hak untuk menggunakannya.
- Ganti data rekening di bagian CONFIG pada script.js.
- Ganti isi Love Story dengan kisah dan tanggal sebenarnya.
- Tambahkan link video YouTube jika video prewedding tersedia.
- Periksa kembali alamat dan jam acara.

NAMA TAMU OTOMATIS
Contoh:
http://localhost:5500/?to=Keluarga%20Bapak%20Asep
Nama tamu akan tampil pada cover undangan. Untuk setiap penerima, buat link berbeda dengan mengganti teks setelah ?to=.

NAVIGASI SEPERTI SLIDE
Setelah undangan dibuka, gunakan tombol ‹ dan › di bagian bawah untuk berpindah antarbagian. Pengunjung juga tetap bisa scroll seperti biasa. Angka menunjukkan posisi bagian yang sedang dibuka.

Untuk setiap tamu, ubah nilai setelah ?to=.
Jika website sudah online, gunakan URL website Anda dengan format yang sama.

BATASAN FITUR TANPA BACKEND
RSVP dan ucapan pada versi ini tersimpan di localStorage browser masing-masing pengunjung.
Artinya, pemilik undangan tidak otomatis menerima data RSVP dari semua tamu.
Untuk mengumpulkan data secara terpusat dibutuhkan backend atau layanan database/form eksternal.
Fitur nama tamu otomatis bekerja dari parameter URL, tidak membuat daftar link tamu secara otomatis.

VIDEO
Area video pada versi awal adalah placeholder. Untuk memasukkan video YouTube:
1. Salin ID video YouTube.
2. Ganti elemen .video-placeholder pada index.html dengan iframe embed YouTube.
Contoh:
<iframe width="100%" height="315"
 src="https://www.youtube.com/embed/ID_VIDEO"
 title="Video prewedding" frameborder="0"
 allowfullscreen></iframe>

PUBLIKASI
Untuk membagikan undangan melalui internet, unggah folder project ke layanan hosting statis seperti GitHub Pages atau Netlify.
Pastikan index.html berada di root folder yang dipublikasikan.
