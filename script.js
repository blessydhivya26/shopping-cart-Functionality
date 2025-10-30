const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cartItemsContainer = document.getElementById('cart-items');
const totalPriceEl = document.getElementById('total-price');

let cart = [];

// Add item to cart
function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ name, price, quantity: 1 });
  }
  updateCart();
}

// Update cart display
function updateCart() {
  cartItemsContainer.innerHTML = '';
  let total = 0;

  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.price}</td>
      <td>
        <input type="number" min="1" value="${item.quantity}"
               onchange="updateQuantity('${item.name}', this.value)">
      </td>
      <td>${itemTotal}</td>
      <td><button onclick="removeItem('${item.name}')">🗑️</button></td>
    `;
    cartItemsContainer.appendChild(row);
  });

  totalPriceEl.textContent = total;
}

// Update quantity
function updateQuantity(name, quantity) {
  const item = cart.find(i => i.name === name);
  if (item) {
    item.quantity = parseInt(quantity);
    if (item.quantity <= 0) removeItem(name);
  }
  updateCart();
}

// Remove item
function removeItem(name) {
  cart = cart.filter(item => item.name !== name);
  updateCart();
}

// Add to cart button event
addToCartButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const name = btn.getAttribute('data-name');
    const price = parseFloat(btn.getAttribute('data-price'));
    addToCart(name, price);
  });
});
