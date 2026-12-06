// Navigasi untuk layar kecil
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}

// Pencarian pada halaman ensiklopedia awan
const cloudSearch = document.querySelector("#cloud-search");
if (cloudSearch) {
  const cards = [...document.querySelectorAll(".cloud-card")];
  const emptyState = document.querySelector("#empty-state");

  cloudSearch.addEventListener("input", () => {
    const keyword = cloudSearch.value.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const searchableText = (card.innerText + " " + card.dataset.search).toLowerCase();
      const match = searchableText.includes(keyword);
      card.hidden = !match;
      if (match) visibleCount++;
    });

    if (emptyState) emptyState.hidden = visibleCount !== 0;
  });
}

// Formulir kontak: kirim pesan melalui WhatsApp
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  const formStatus = document.querySelector("#form-status");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const topic = document.querySelector("#topic").value;
    const message = document.querySelector("#message").value.trim();

    // Ganti nomor ini dengan nomor WhatsApp tujuan (format 62, tanpa angka 0 di depan)
    const whatsappNumber = "6289688157503";

    const whatsappMessage =
      "Halo, saya ingin menghubungi Awanpedia.\\n\\n" +
      "Nama: " + name + "\\n" +
      "Email: " + email + "\\n" +
      "Topik: " + topic + "\\n\\n" +
      "Pesan:\\n" + message;

    const whatsappURL =
      "https://wa.me/" + whatsappNumber +
      "?text=" + encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank");
    formStatus.textContent = "WhatsApp terbuka dengan pesan yang sudah disiapkan. Tekan Kirim di WhatsApp untuk mengirim pesan.";
  });
}
