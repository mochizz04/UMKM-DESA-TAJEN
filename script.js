// Smooth scroll saat klik menu navbar
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Tombol WhatsApp
function hubungiWhatsApp(namaProduk) {
  const nomor = "6281267973384"; // Ganti dengan nomor WhatsApp UMKM Desa Tajen
  const pesan = `Halo, saya tertarik dengan produk ${namaProduk} dari UMKM Desa Tajen.`;
  const url = `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;

  window.open(url, "_blank");
}

// Efek navbar saat discroll
window.addEventListener('scroll', function () {
  const header = document.querySelector('header');

  if (window.scrollY > 50) {
    header.classList.add('header-scroll');
  } else {
    header.classList.remove('header-scroll');
  }
});