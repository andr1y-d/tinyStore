let favourites = JSON.parse(localStorage.getItem('favs')) || [];

function initProductList(containerId, buttonId, perPage, productsData) {
  let currentIndex = 0;
  const container = document.getElementById(containerId);
  const btn = document.getElementById(buttonId);

  function getRatingPercentage(rating) {
    return (rating / 5) * 100;
  }

  function renderProducts() {
    const slice = productsData.slice(currentIndex, currentIndex + perPage);

    slice.forEach(product => {
      const div = document.createElement("div");
      div.classList.add("product-card");

      let priceHtml = '';
      if (product.price === product.price_without_discount) {
        priceHtml = `<span class="curr-price">${product.price} UAH</span>`;
      } else {
        priceHtml = `
      <span class="curr-price">${product.price} UAH</span>
      <span class="prev-price">${product.price_without_discount} UAH</span>
    `;
      }

      div.innerHTML = `
        <div class="product-image">
          <img class="slide" src="${product.image}" alt="${product.name}">
        </div>
        <div class="product-info">
          <div class="title-container">
            <div class="product-title">${product.name}</div>
            <svg id="${product.id}" class="fav-button ${favourites.includes(product.id.toString()) ? 'in-favourites' : ''}" width="20" height="20" viewBox="0 0 26 22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M23.477 1.50749C20.7094 -0.771094 16.5707 -0.392967 14.0011 2.17044L13.0007 3.17223L12.0003 2.17535C9.92845 0.103017 5.74911 -1.14431 2.52448 1.50749C-0.664617 4.13964 -0.832197 8.86377 2.02174 11.712L11.848 21.5237C12.1628 21.8379 12.5793 22 12.9957 22C13.4121 22 13.8285 21.8429 14.1433 21.5237L23.9696 11.712C26.8337 8.86377 26.6661 4.13964 23.477 1.50749ZM22.8118 10.6218L13.0211 20.4335L3.18972 10.6218C1.2397 8.67717 0.833443 4.96956 3.58073 2.70571C6.36357 0.407483 9.63392 2.07222 10.8324 3.27044L13.0007 5.43608L15.1691 3.27044C16.3473 2.09187 19.6481 0.422215 22.4208 2.70571C25.163 4.96465 24.7618 8.67226 22.8118 10.6218Z" fill="#2E2E2E"/>
            </svg>
          </div>
          <div class="product-available">
            ${product.available ? "В наявності" : "Немає в наявності"}
          </div>
          <div class="product-price">
            <div>${priceHtml}</div>
            <div class="rating-container">
              <div class="stars-base">
                <svg width="72" height="13" viewBox="0 0 72 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 9.44897L9.09 11.314L8.27 7.79896L11 5.43396L7.405 5.12896L6 1.81396L4.595 5.12896L1 5.43396L3.73 7.79896L2.91 11.314L6 9.44897Z" fill="#858585"/>
                  <path d="M21 9.44897L24.09 11.314L23.27 7.79896L26 5.43396L22.405 5.12896L21 1.81396L19.595 5.12896L16 5.43396L18.73 7.79896L17.91 11.314L21 9.44897Z" fill="#858585"/>
                  <path d="M36 9.44897L39.09 11.314L38.27 7.79896L41 5.43396L37.405 5.12896L36 1.81396L34.595 5.12896L31 5.43396L33.73 7.79896L32.91 11.314L36 9.44897Z" fill="#858585"/>
                  <path d="M51 9.44897L54.09 11.314L53.27 7.79896L56 5.43396L52.405 5.12896L51 1.81396L49.595 5.12896L46 5.43396L48.73 7.79896L47.91 11.314L51 9.44897Z" fill="#858585"/>
                  <path d="M66 9.44897L69.09 11.314L68.27 7.79896L71 5.43396L67.405 5.12896L66 1.81396L64.595 5.12896L61 5.43396L63.73 7.79896L62.91 11.314L66 9.44897Z" fill="#858585"/>
                </svg>
              </div>
              <div class="stars-fill">
                <svg width="72" height="13" viewBox="0 0 72 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 9.44897L9.09 11.314L8.27 7.79896L11 5.43396L7.405 5.12896L6 1.81396L4.595 5.12896L1 5.43396L3.73 7.79896L2.91 11.314L6 9.44897Z" fill="#2E2E2E"/>
                  <path d="M21 9.44897L24.09 11.314L23.27 7.79896L26 5.43396L22.405 5.12896L21 1.81396L19.595 5.12896L16 5.43396L18.73 7.79896L17.91 11.314L21 9.44897Z" fill="#2E2E2E"/>
                  <path d="M36 9.44897L39.09 11.314L38.27 7.79896L41 5.43396L37.405 5.12896L36 1.81396L34.595 5.12896L31 5.43396L33.73 7.79896L32.91 11.314L36 9.44897Z" fill="#2E2E2E"/>
                  <path d="M51 9.44897L54.09 11.314L53.27 7.79896L56 5.43396L52.405 5.12896L51 1.81396L49.595 5.12896L46 5.43396L48.73 7.79896L47.91 11.314L51 9.44897Z" fill="#2E2E2E"/>
                  <path d="M66 9.44897L69.09 11.314L68.27 7.79896L71 5.43396L67.405 5.12896L66 1.81396L64.595 5.12896L61 5.43396L63.73 7.79896L62.91 11.314L66 9.44897Z" fill="#2E2E2E"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      `;

      const starsFill = div.querySelector(".stars-fill");
      if (starsFill) {
        starsFill.style.width = `${getRatingPercentage(product.rating)}%`;
      }

      container.appendChild(div);
    });


    currentIndex += perPage;

    if (currentIndex >= productsData.length) {
      btn.style.display = "none";
    }
  }

  renderProducts();
  btn.addEventListener("click", renderProducts);
}

document.getElementById('product-list').addEventListener('click', (e) => {
  const btn = e.target.closest('.fav-button');
  if (!btn) return;
  setFavs(btn.id);

  if (favourites.includes(btn.id)) {
    btn.classList.add('in-favourites');
  } else {
    btn.classList.remove('in-favourites');
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const products = JSON.parse(document.getElementById("products-data").textContent);

  initProductList("product-list", "load-more", 12, products);
  initProductList("product-list-normal", "load-more-normal", 2, products);
  initProductList("product-list-reverse", "load-more-reverse", 2, products);
});
