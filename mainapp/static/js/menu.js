const buttons = document.querySelectorAll('.menu');
const menuContainer = document.getElementById('menu-container');
let isOpen = false;

function renderMenu() {
  let existingCard = document.getElementById('card-menu');

  if (isOpen) {
    if (!existingCard) {
      const card = document.createElement("div");
      card.id = 'card-menu';
      card.className = 'active';
      card.innerHTML = `
        <div class="card-container">
          <div class="card-categories">
            ${categories.map(el => `<div>${el.name}</div>`).join('')}
          </div>
          <div class="card-categories sub">
            <div>cat1</div>
            <div>cat1</div>
            <div>cat1</div>
            <div>cat1</div>
          </div>
        </div>
      `;
      menuContainer.appendChild(card);
    }
  } else {
    if (existingCard) {
      const card = document.getElementById("card-menu");
      card.className = '';
      setTimeout(() => existingCard.remove(), 750);
    }
  }
}

buttons.forEach(el => {
  el.addEventListener('click', () => {
    isOpen = !isOpen;
    renderMenu();
  });
});
