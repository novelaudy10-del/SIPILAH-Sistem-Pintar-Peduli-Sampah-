// A single script for the lesson cards, spoken instructions and standard bank.
window.lessons = {
  items: {
    banana: ['Kulit Pisang', 'Kulit buah bisa membusuk dan menjadi kompos.'],
    apple: ['Sisa Apel', 'Sisa buah mudah membusuk. Komposnya berguna untuk tanaman.'],
    leaf: ['Daun Kering', 'Daun yang gugur bisa diolah menjadi kompos.'],
    bread: ['Roti Basi', 'Roti basi termasuk sisa makanan. Jangan dimakan, ya!'],
    bottle: ['Botol Plastik', 'Plastik sulit terurai. Botol bersih bisa didaur ulang di tempat yang menerimanya.'],
    can: ['Kaleng Minuman', 'Kaleng terbuat dari logam. Logamnya bisa diolah kembali.'],
    duck: ['Bebek Plastik', 'Bebek mainan ini terbuat dari plastik. Kalau masih bagus, pakai lagi.'],
    straw: ['Gelas Plastik dan Sedotan', 'Gelas dan sedotan ini terbuat dari plastik. Coba bawa botol minum sendiri.'],
    battery: ['Baterai Bekas', 'Baterai bisa bocor.'],
    bulb: ['Lampu Bekas', 'Kaca lampu bisa pecah dan melukai tangan.'],
    medicine: ['Botol Bekas Obat', 'Di dalam botol mungkin masih ada sisa obat.'],
    thermometer: ['Termometer Raksa', 'Raksa di dalamnya berbahaya jika termometer pecah.'],
    box: ['Kardus Bekas', 'Kardus bersih dan kering bisa diolah menjadi kertas baru.'],
    paper: ['Kertas Buku', 'Pakai sisi kertas yang kosong sebelum didaur ulang.'],
    newspaper: ['Koran Bekas', 'Koran terbuat dari kertas. Koran kering bisa didaur ulang.'],
    carton: ['Karton Susu', 'Karton minuman perlu tempat daur ulang khusus. Ikuti petunjuk guru.']
  },
  bins: ['Hijau, organik.', 'Kuning, anorganik.', 'Merah, bahan berbahaya.', 'Biru, daur ulang kertas dan karton.'],
  safety: 'Kalau melihat benda asli, jangan sentuh. Menjauh dan panggil orang dewasa.',
  sounds: {
    play: 'Ketuk bendanya, lalu pilih tong yang cocok.',
    choose: 'Sekarang pilih tongnya.',
    end: 'Giliranmu selesai. Minta bantuan guru untuk menyimpan skor.',
    done: 'Latihan selesai. Hebat, kamu sudah mencoba semua benda!',
    again: 'Belum tepat. Dengarkan petunjuknya.',
    good: 'Tepat sekali!',
    next: 'Tekan tombol panah untuk lanjut.',
    start: 'Tekan tombol hijau untuk mulai.',
    menu: 'Selamat datang di Si Pilah! Tombol buku untuk belajar. Tombol bintang untuk berlatih. Tombol hijau untuk bermain.',
    practice: 'Ayo berlatih! Kamu bisa mencoba semua benda tanpa dikejar waktu.',
    rules: 'Kamu punya tiga hati dan enam puluh detik. Setiap salah, satu hati hilang.'
  },
  cards: [
    ['hand-pointer','Dua ketukan saja', 'Ketuk benda di meja. Lalu ketuk tong atau tombol warna yang cocok. Tekan gambar pengeras suara untuk mendengar lagi.', ['banana','apple','bottle']],
    ['leaf','Hijau untuk organik', 'Sisa makanan dan daun bisa membusuk. Kita bisa membuat kompos untuk tanaman.', ['banana','apple','leaf','bread']],
    ['bottle-water','Kuning untuk anorganik', 'Di permainan ini, plastik dan kaleng masuk ke tong kuning. Sebagian juga bisa didaur ulang.', ['bottle','can','duck','straw']],
    ['triangle-exclamation','Merah untuk bahaya', 'Pilih merah di layar saja. Kalau melihat benda asli, jangan sentuh. Menjauh dan panggil orang dewasa.', ['battery','bulb','medicine','thermometer']],
    ['box','Biru untuk daur ulang', 'Di sini, biru untuk kertas dan karton. Jaga tetap bersih dan kering. Ikuti aturan daur ulang di sekolahmu.', ['box','paper','newspaper','carton']],
    ['seedling','Sepuluh menit peduli', 'Saat kegiatan Semutlis, rapikan meja dan periksa halaman bersama guru. Bawa botol isi ulang untuk mengurangi sampah plastik.', ['bottle','leaf','paper']],
    ['star','Ayo coba sendiri!', 'Pilih latihan bergambar bintang untuk belajar tanpa batas waktu. Untuk estafet, kamu punya tiga hati dan enam puluh detik.', ['duck','carton','apple']]
  ]
};
