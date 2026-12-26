
// Menu navigasi untuk HP
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", function() {
    nav.classList.toggle("active");
});

// Menutup menu setelah memilih halaman
document.querySelectorAll("#nav a").forEach(function(link) {
    link.addEventListener("click", function() {
        nav.classList.remove("active");
    });
});

// Simulasi formulir pendaftaran
const form = document.getElementById("formDaftar");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value;
    const jurusan = document.getElementById("jurusan").value;

    document.getElementById("pesan").textContent =
        "Terima kasih, " + nama +
        "! Pendaftaran simulasi untuk program studi " +
        jurusan + " berhasil dilakukan.";

    form.reset();
});
