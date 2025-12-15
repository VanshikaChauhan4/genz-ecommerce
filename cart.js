let cart = JSON.parse(localStorage.getItem("cart")) || [];
const container = document.getElementById("cartItems");
const totalEl = document.getElementById("total");

function renderCart(){
  container.innerHTML = "";
  let total = 0;

  cart.forEach((item,i)=>{
    total += item.price * item.qty;
    container.innerHTML += `
      <div class="product-card">
        <h3>${item.name}</h3>
        <p>₹${item.price} × ${item.qty}</p>
        <button onclick="removeItem(${i})">Remove</button>
      </div>
    `;
  });

  totalEl.innerText = `Total: ₹${total}`;
}

function removeItem(i){
  cart.splice(i,1);
  localStorage.setItem("cart",JSON.stringify(cart));
  renderCart();
}

function checkout(){
  alert("Redirecting to payment gateway...");
}

renderCart();
