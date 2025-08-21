let cart = [];
let total = 0;

function addToCart(name, price) {
  cart.push({name, price});
  total += price;
  updateCart();
}

function updateCart() {
  document.getElementById("cart-count").innerText = cart.length;
  let cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";
  cart.forEach(item => {
    let li = document.createElement("li");
    li.textContent = `${item.name} - ฿${item.price}`;
    cartItems.appendChild(li);
  });
  document.getElementById("total").innerText = "รวม: ฿" + total;
}

function toggleCart() {
  document.getElementById("cart").classList.toggle("active");
}

function checkout() {
  alert("ขอบคุณที่สั่งซื้อสินค้า! 🛒");
  cart = [];
  total = 0;
  updateCart();
  toggleCart();
}
