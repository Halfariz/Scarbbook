// Mengambil elemen form berdasarkan ID
const loginForm = document.getElementById("formLogin");

loginForm.addEventListener("submit", function (event) {
  // Mencegah form melakukan reload halaman
  event.preventDefault();

  // Mengambil nilai yang diketik user
  const email = document.getElementById("username").value;
  const sandi = document.getElementById("password").value;

  // Logika pengecekan email dan password spesifik
  if (email === "fariz@gmail.com" && sandi === "fariz123") {
    alert("Login Berhasil! Selamat datang, Fariz.");
    // Pindah ke halaman home.html
    window.location.href = "home.html";
  } else {
    // Jika salah, munculkan peringatan
    alert("Email atau Sandi salah. Silakan coba lagi!");
  }
});
