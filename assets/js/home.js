// Home page: fetch a small featured selection from DummyJSON.
document.addEventListener("DOMContentLoaded", async () => {
  const grid = document.getElementById("featured-products");
  if (!grid) return;
  try {
    const response = await fetch("https://dummyjson.com/products?limit=4&select=id,title,price,rating,thumbnail,category");
    if (!response.ok) throw new Error("API javobi muvaffaqiyatsiz.");
    const data = await response.json();
    grid.replaceChildren(...data.products.map(createProductCard));
    if (window.AOS) AOS.refresh();
  } catch (error) {
    grid.innerHTML = '<p class="error-state">Mahsulotlarni yuklab bo‘lmadi. Internet aloqasini tekshirib, sahifani yangilang.</p>';
    console.error(error);
  }
});
