// Products page: DummyJSON API, search, category filter and sorting.
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("products-grid");
  const searchInput = document.getElementById("product-search");
  const categorySelect = document.getElementById("category-filter");
  const sortSelect = document.getElementById("sort-filter");
  const count = document.getElementById("results-count");
  const pagination = document.getElementById("pagination");
  if (!grid) return;

  const PAGE_SIZE = 12;
  let allProducts = [];
  let currentPage = 1;

  async function loadProducts() {
    try {
      const response = await fetch("https://dummyjson.com/products?limit=0");
      if (!response.ok) throw new Error("API javobi muvaffaqiyatsiz.");
      const data = await response.json();
      allProducts = data.products || [];
      const categories = [...new Set(allProducts.map(item => item.category).filter(Boolean))].sort();
      categories.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category.replaceAll("-", " ");
        categorySelect.append(option);
      });
      render();
    } catch (error) {
      grid.innerHTML = '<p class="error-state">Mahsulotlarni yuklab bo‘lmadi. Iltimos, internet aloqasini tekshiring va qayta urinib ko‘ring.</p>';
      count.textContent = "API bilan bog'lanishda xatolik yuz berdi.";
      console.error(error);
    }
  }

  function getFilteredProducts() {
    const query = searchInput.value.trim().toLowerCase();
    const category = categorySelect.value;
    const sort = sortSelect.value;
    let result = allProducts.filter(product => {
      const matchesQuery = `${product.title} ${product.description} ${product.category}`.toLowerCase().includes(query);
      return matchesQuery && (!category || product.category === category);
    });
    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);
    if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
    return result;
  }

  function render() {
    const filtered = getFilteredProducts();
    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    currentPage = Math.min(currentPage, totalPages);
    const start = (currentPage - 1) * PAGE_SIZE;
    const visible = filtered.slice(start, start + PAGE_SIZE);
    count.textContent = `${filtered.length} ta mahsulot topildi`;
    grid.replaceChildren();
    if (!visible.length) {
      grid.innerHTML = '<div class="empty-state"><span>⌕</span><h3>Mahsulot topilmadi</h3><p>Qidiruv so‘zini yoki filtrlarni o‘zgartirib ko‘ring.</p></div>';
    } else {
      visible.forEach(product => grid.append(createProductCard(product)));
    }
    pagination.replaceChildren();
    if (totalPages > 1) {
      const previous = makePageButton("←", currentPage > 1, () => { currentPage--; render(); });
      pagination.append(previous);
      for (let page = 1; page <= totalPages; page++) {
        const button = makePageButton(String(page), true, () => { currentPage = page; render(); });
        if (page === currentPage) button.classList.add("current");
        pagination.append(button);
      }
      pagination.append(makePageButton("→", currentPage < totalPages, () => { currentPage++; render(); }));
    }
    if (window.AOS) AOS.refresh();
  }

  function makePageButton(label, enabled, action) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.disabled = !enabled;
    button.addEventListener("click", action);
    return button;
  }

  [searchInput, categorySelect, sortSelect].forEach(control => {
    control.addEventListener(control === searchInput ? "input" : "change", () => {
      currentPage = 1;
      render();
    });
  });
  loadProducts();
});
