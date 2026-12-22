const menu = document.querySelector(".menu");
const links = document.querySelector(".links");
if (menu && links) menu.addEventListener("click", () => links.classList.toggle("open"));
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
const form = document.getElementById("contactForm");
if (form) form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent("Portfolyo iletişim - " + data.get("name"));
  const body = encodeURIComponent("Ad: " + data.get("name") + "\nE-posta: " + data.get("email") + "\n\n" + data.get("message"));
  // bilal@example.com adresini kendi e-posta adresinle değiştir.
  window.location.href = "mailto:bilal@example.com?subject=" + subject + "&body=" + body;
});
