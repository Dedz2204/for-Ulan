Folder untuk file musik latar (opsional).

Cara menggunakan musik pribadi (MP3):
1. Letakkan file musik Anda di folder ini, misalnya: birthday.mp3
2. Buka js/script.js
3. Pada bagian BIRTHDAY_CONFIG.music, ubah:
   src: "assets/music/birthday.mp3"

Jika src dibiarkan kosong (""), website secara otomatis memutar melodi
kotak musik "Happy Birthday" lembut menggunakan Web Audio API bawaan browser
tanpa error dan tanpa file eksternal.
