// ================= GET CART =================
let cart = JSON.parse(localStorage.getItem("cart")) || [];

let cartContainer = document.getElementById("cartItems");

// ================= RENDER CART =================
function renderCart(){

cartContainer.innerHTML = "";

let totalItems = 0;
let totalPrice = 0;

if(cart.length === 0){
cartContainer.innerHTML = "<h2>Your cart is empty 😢</h2>";
document.getElementById("totalItems").innerText = 0;
document.getElementById("totalPrice").innerText = 0;
return;
}

cart.forEach((item,index)=>{

totalItems += item.qty;
totalPrice += item.price * item.qty;

cartContainer.innerHTML += `

<div class="cart-box">

<img src="../${item.image}">

<div>

<h3>${item.name}</h3>
<p>₹${item.price}</p>

<p>
<button class="qty-btn" onclick="changeQty(${index},-1)">-</button>
${item.qty}
<button class="qty-btn" onclick="changeQty(${index},1)">+</button>
</p>

<button class="remove" onclick="removeItem(${index})">
Remove
</button>

</div>

</div>

`;

});

document.getElementById("totalItems").innerText = totalItems;
document.getElementById("totalPrice").innerText = totalPrice;

}

// ================= CHANGE QTY =================
function changeQty(index,val){
cart[index].qty += val;

if(cart[index].qty <= 0){
cart.splice(index,1);
}

localStorage.setItem("cart",JSON.stringify(cart));
renderCart();
}

// ================= REMOVE ITEM =================
function removeItem(index){
cart.splice(index,1);
localStorage.setItem("cart",JSON.stringify(cart));
renderCart();
}

// ================= GO TO PAYMENT =================
function goToPayment(){

if(cart.length === 0){
alert("Cart is empty ❌");
return;
}

// get selected payment
let payment = document.querySelector('input[name="pay"]:checked');

if(!payment){
alert("Please select payment method ⚠️");
return;
}

let method = payment.value;

// 🟢 UPI
if(method === "upi"){
window.location.href = "../payment.html";
}

// 🔥 COD
else if(method === "cod"){

let orders = JSON.parse(localStorage.getItem("orders")) || [];

let id = "ORD" + Math.floor(Math.random()*100000);

let total = 0;
cart.forEach(item=>{
total += item.price * item.qty;
});

orders.push({
id: id,
items: cart,
total: total,
date: new Date().toLocaleString(),
status: "Order Placed (COD)"
});

localStorage.setItem("orders", JSON.stringify(orders));

// clear cart
localStorage.removeItem("cart");

alert("Order placed successfully ✅");

// go success page
window.location.href = "../success.html";

}

}

// ================= FIRST LOAD =================
renderCart();