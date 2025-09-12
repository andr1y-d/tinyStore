const input = document.getElementById("search-input");
const resultsContainer = document.querySelector(".search-res-container");
let timeout = null;

async function searchProducts(query) {
  try {
    const response = await fetch(`/search/?query=${encodeURIComponent(query)}`);
    if (!response.ok) {
      throw new Error("Помилка запиту");
    }
    const products = await response.json();
    renderProducts(products);
  } catch (err) {
    console.error(err);
    resultsContainer.innerHTML = "<p>Помилка при пошуку</p>";
    resultsContainer.classList.add("active");
  }
}

function renderProducts(products) {
  resultsContainer.innerHTML = "";

  if (!products.length) {
    resultsContainer.innerHTML = "<p>Нічого не знайдено</p>";
    resultsContainer.classList.add("active");
    return;
  }

  products.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("search-res-card");

    let priceHtml = "";
    if (product.price === product.price_without_discount) {
      priceHtml = `<div class="curr-price">${product.price} UAH</div>`;
    } else {
      priceHtml = `
        <div class="curr-price">${product.price} UAH</div>
        <div class="prev-price search">${product.price_without_discount} UAH</div>
      `;
    }

    card.innerHTML = `
      <div class="search-res-image-container">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="search-res-info">
        <div class="product-title">${product.name}</div>
        <div class="price-container">${priceHtml}</div>
        <div class="product-available search">
          ${product.available ? "В наявності" : "Немає в наявності"}
        </div>
      </div>
    `;

    resultsContainer.appendChild(card);
  });

  const buttonContainer = document.createElement("div");
  buttonContainer.classList.add("button-container");
  buttonContainer.innerHTML = `
    <button id="load-more-search">Переглянути всі результати</button>
  `;
  resultsContainer.appendChild(buttonContainer);

  resultsContainer.classList.add("active");
}

input.addEventListener("input", e => {
  clearTimeout(timeout);
  const query = e.target.value.trim();

  if (!query) {
    resultsContainer.innerHTML = "";
    resultsContainer.classList.remove("active");
    return;
  }

  timeout = setTimeout(() => {
    if (query.length > 1) {
      searchProducts(query);
    }
  }, 500);
});
