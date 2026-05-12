/* =========================================
   FILE JAVASCRIPT
   File ini mengatur interaktivitas (fungsi klik, gerak, dll)
   pada situs web Anda.
   ========================================= */

// 1. MENGATUR MENU NAVIGASI DI HP (Layar Kecil)
// Mengambil elemen tombol menu dan daftar tautan
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

// Menambahkan perintah: Jika tombol menu diklik, jalankan fungsi ini
mobileMenuBtn.addEventListener('click', function() {
    // toggle() berfungsi seperti saklar lampu.
    // Jika class 'active' belum ada, tambahkan. Jika sudah ada, hapus.
    // Class 'active' ini sudah kita atur di file CSS agar menu muncul ke bawah.
    navLinks.classList.toggle('active');
});

// 2. MENUTUP MENU HP SECARA OTOMATIS JIKA TAUTAN DIKLIK
// Jika seseorang mengklik 'Kategori' di HP, menu harus menutup sendiri.
const links = document.querySelectorAll('.nav-links a');

links.forEach(function(link) {
    link.addEventListener('click', function() {
        // Hapus class 'active' sehingga menu tersembunyi kembali
        navLinks.classList.remove('active');
    });
});
