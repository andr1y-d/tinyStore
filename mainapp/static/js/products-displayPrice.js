const currPrice = document.getElementById('curr-price');
const prevPrice = document.getElementById('prev-price');

const productCard = document.querySelectorAll('.product-card')

function setPrice() {
  if (currPrice && prevPrice && currPrice.textContent === prevPrice.textContent) {
    prevPrice.style.display = 'none';
  }
}

setPrice()

productCard.forEach(() => setPrice())
