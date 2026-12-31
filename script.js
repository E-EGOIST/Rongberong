const phoneNumber = "+8801707504383";
const productGrid = document.getElementById("productGrid");
const filters = document.getElementById("categoryFilters");
const modalBackdrop = document.getElementById("modalBackdrop");

function money(price) {
  return price > 0 ? `৳ ${Number(price).toLocaleString("en-BD")}` : "Price coming soon";
}

function productCard(product) {
  const image = product.image
    ? `<img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy">`
    : `<div class="product-placeholder"><strong>${product.category}</strong><span>YOUR PRODUCT PHOTO</span></div>`;
  return `
    <article class="product-card">
      <div class="product-image-wrap">
        ${image}
        <span class="product-category">${product.category}</span>
      </div>
      <div class="product-info">
        <div><h3>${product.name}</h3><span class="product-meta">${product.audience} · Rongberong</span></div>
        <span class="product-price">${money(product.price)}</span>
      </div>
      <div class="product-actions">
        <button class="details-button" data-details="${product.id}">View details</button>
        <a class="order-link" href="tel:${phoneNumber}">Call to order ↗</a>
      </div>
    </article>`;
}

function renderProducts(category = "All") {
  const visible = products.filter(p => category === "All" || p.audience === category);
  productGrid.innerHTML = visible.map(productCard).join("");
  productGrid.querySelectorAll("[data-details]").forEach(button => {
    button.addEventListener("click", () => showDetails(Number(button.dataset.details)));
  });
}

function showDetails(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  document.getElementById("modalImage").src = product.image || "";
  document.getElementById("modalImage").alt = product.name;
  document.getElementById("modalImage").style.display = product.image ? "block" : "none";
  document.getElementById("modalPlaceholder").style.display = product.image ? "none" : "grid";
  document.getElementById("modalPlaceholder").innerHTML = `<strong>${product.category}</strong><span>PRODUCT PHOTO TO BE ADDED</span>`;
  document.getElementById("modalCategory").textContent = product.category;
  document.getElementById("modalName").textContent = product.name;
  document.getElementById("modalPrice").textContent = money(product.price);
  document.getElementById("modalDescription").textContent = product.description;
  document.getElementById("modalSizes").textContent = product.sizes;
  document.getElementById("modalColors").textContent = product.colors;
  document.getElementById("modalCall").href = `tel:${phoneNumber}`;
  modalBackdrop.classList.add("open");
  modalBackdrop.setAttribute("aria-hidden", "false");
}

document.addEventListener("click", event => {
  if (event.target.id === "modalClose" || event.target === modalBackdrop) {
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
  }
});

filters.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  filters.querySelectorAll(".filter-chip").forEach(chip => chip.classList.remove("active"));
  button.classList.add("active");
  renderProducts(button.dataset.category);
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();
renderProducts();
