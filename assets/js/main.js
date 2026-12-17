// Shared interactions: mobile navigation, back-to-top and AOS.
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.classList.toggle("is-active", isOpen);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuButton.classList.remove("is-active");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  }

  const topButton = document.querySelector(".back-to-top");
  if (topButton) {
    window.addEventListener("scroll", () => topButton.classList.toggle("visible", window.scrollY > 400));
    topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  if (window.AOS) AOS.init({ duration: 700, once: true, offset: 70 });
});

// Shared product card template.
function createProductCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";
  const image = product.thumbnail || (product.images && product.images[0]) || "";
  const price = Number(product.price || 0).toFixed(2);
  card.innerHTML = `
    <a class="product-image" href="https://dummyjson.com/products/${encodeURIComponent(product.id)}" target="_blank" rel="noopener" aria-label="${escapeHTML(product.title)} haqida">
      <span class="product-tag">${escapeHTML(product.category || "Mahsulot")}</span>
      <img src="${escapeHTML(image)}" alt="${escapeHTML(product.title)}" loading="lazy">
      <span class="image-arrow">↗</span>
    </a>
    <div class="product-card-info">
      <div class="product-rating">★ <span>${Number(product.rating || 0).toFixed(1)}</span></div>
      <h3>${escapeHTML(product.title)}</h3>
      <div class="product-card-bottom"><strong>$${price}</strong><span>NovaStore tanlovi</span></div>
    </div>`;
  return card;
}
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
