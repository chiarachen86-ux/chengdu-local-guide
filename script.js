const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");

const contactLinks = {
  whatsapp: "https://wa.me/8615651112321",
  instagram: "https://www.instagram.com/yourchengdubestiest/",
  tiktok: "https://www.tiktok.com/@yourchengdubestiest",
  youtube: "https://www.youtube.com/@Chiara_Chen_UZ17A",
};

const paypalPaymentLinks = {
  // Paste PayPal Payment Links here after creating them in PayPal.
  "panda-day-trip": "",
  "home-dumpling-experience": "",
  "airport-pickup-first-day": "",
  "chengdu-local-life": "",
  "western-sichuan-crossing": "",
};

document.querySelectorAll("[data-contact]").forEach((link) => {
  const contactType = link.dataset.contact;
  if (contactLinks[contactType]) {
    link.href = contactLinks[contactType];
  }
});

document.querySelectorAll("[data-product-pay]").forEach((button) => {
  const productId = button.dataset.productPay;
  const paymentLink = paypalPaymentLinks[productId];

  if (paymentLink) {
    button.disabled = false;
    button.textContent = "Pay with PayPal";
    button.classList.remove("btn-disabled");
    button.classList.add("btn-outline");
    button.addEventListener("click", () => {
      window.open(paymentLink, "_blank", "noopener,noreferrer");
    });
  } else {
    button.disabled = true;
    button.textContent = "PayPal link coming soon";
    button.classList.add("btn-disabled");
  }
});

function syncHeader() {
  header.classList.toggle("is-scrolled", document.body.classList.contains("product-page") || window.scrollY > 12);
}

function closeNav() {
  document.body.classList.remove("nav-open");
  header.classList.remove("nav-active");
  nav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "Open navigation");
}

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  document.body.classList.toggle("nav-open", isOpen);
  header.classList.toggle("nav-active", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeNav);
});

window.addEventListener("scroll", syncHeader, { passive: true });
window.addEventListener("resize", () => {
  if (window.innerWidth > 800) {
    closeNav();
  }
});

syncHeader();
