// ================================
// PRODUCTS DATA
// ================================

const products = [
{
id:1,
name:"iPhone 15 Pro",
price:999,
oldPrice:1199,
rating:"★★★★★",
category:"electronics",
discount:"20%",
image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800",
description:"Latest iPhone with incredible performance and camera system."
},
{
id:2,
name:"Gaming Laptop",
price:1499,
oldPrice:1799,
rating:"★★★★★",
category:"electronics",
discount:"15%",
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
description:"Powerful gaming laptop with RTX graphics."
},
{
id:3,
name:"Mechanical Keyboard",
price:89,
oldPrice:120,
rating:"★★★★☆",
category:"gaming",
discount:"25%",
image:"https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800",
description:"RGB mechanical keyboard with blue switches."
},
{
id:4,
name:"Gaming Mouse",
price:49,
oldPrice:69,
rating:"★★★★☆",
category:"gaming",
discount:"30%",
image:"https://images.unsplash.com/photo-1527814050087-3793815479db?w=800",
description:"Ultra-light gaming mouse with RGB."
},
{
id:5,
name:"Smart Watch",
price:199,
oldPrice:249,
rating:"★★★★★",
category:"electronics",
discount:"20%",
image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
description:"Track fitness, calls and notifications."
},
{
id:6,
name:"Bluetooth Speaker",
price:59,
oldPrice:89,
rating:"★★★★☆",
category:"electronics",
discount:"35%",
image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800",
description:"Portable speaker with powerful bass."
},
{
id:7,
name:"Running Shoes",
price:99,
oldPrice:149,
rating:"★★★★☆",
category:"fashion",
discount:"33%",
image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
description:"Comfortable running shoes."
},
{
id:8,
name:"Fashion Hoodie",
price:39,
oldPrice:59,
rating:"★★★★☆",
category:"fashion",
discount:"25%",
image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
description:"Premium cotton hoodie."
},
{
id:9,
name:"Home Lamp",
price:29,
oldPrice:45,
rating:"★★★★☆",
category:"home",
discount:"20%",
image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800",
description:"Modern decorative lamp."
},
{
id:10,
name:"Coffee Maker",
price:79,
oldPrice:119,
rating:"★★★★★",
category:"home",
discount:"30%",
image:"https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800",
description:"Automatic coffee maker."
},
{
id:11,
name:"Wireless Earbuds",
price:89,
oldPrice:129,
rating:"★★★★★",
category:"electronics",
discount:"25%",
image:"https://images.unsplash.com/photo-1588421357574-87938a86fa28?w=800",
description:"Premium wireless earbuds."
},
{
id:12,
name:"4K Monitor",
price:399,
oldPrice:499,
rating:"★★★★★",
category:"electronics",
discount:"15%",
image:"https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?w=800",
description:"Ultra HD productivity monitor."
},
{
id:13,
name:"Gaming Chair",
price:249,
oldPrice:329,
rating:"★★★★☆",
category:"gaming",
discount:"20%",
image:"https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=800",
description:"Ergonomic gaming chair."
},
{
id:14,
name:"Desk Setup",
price:299,
oldPrice:399,
rating:"★★★★★",
category:"home",
discount:"15%",
image:"https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800",
description:"Minimalist workstation setup."
},
{
id:15,
name:"Backpack",
price:49,
oldPrice:79,
rating:"★★★★☆",
category:"fashion",
discount:"20%",
image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
description:"Travel backpack with laptop compartment."
},
{
id:16,
name:"Office Chair",
price:199,
oldPrice:279,
rating:"★★★★☆",
category:"home",
discount:"15%",
image:"https://images.unsplash.com/photo-1505843513577-22bb7d21e455?w=800",
description:"Comfortable office chair."
},
{
id:17,
name:"Tablet",
price:349,
oldPrice:449,
rating:"★★★★★",
category:"electronics",
discount:"20%",
image:"https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800",
description:"Portable entertainment tablet."
},
{
id:18,
name:"Smart TV",
price:699,
oldPrice:899,
rating:"★★★★★",
category:"electronics",
discount:"25%",
image:"https://images.unsplash.com/photo-1593784991095-a205069470b6?w=800",
description:"4K Ultra HD Smart TV."
},
{
id:19,
name:"Gaming Headset",
price:79,
oldPrice:109,
rating:"★★★★☆",
category:"gaming",
discount:"20%",
image:"https://images.unsplash.com/photo-1612444530582-fc66183b16f0?w=800",
description:"Immersive surround sound."
},
{
id:20,
name:"Sneakers",
price:89,
oldPrice:129,
rating:"★★★★☆",
category:"fashion",
discount:"15%",
image:"https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800",
description:"Stylish everyday sneakers."
},
{
id:21,
name:"Books Collection",
price:59,
oldPrice:79,
rating:"★★★★★",
category:"home",
discount:"10%",
image:"https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=800",
description:"Bestselling books bundle."
},
{
id:22,
name:"Wireless Charger",
price:29,
oldPrice:39,
rating:"★★★★☆",
category:"electronics",
discount:"10%",
image:"https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800",
description:"Fast wireless charging pad."
},
{
id:23,
name:"Gaming Controller",
price:69,
oldPrice:89,
rating:"★★★★★",
category:"gaming",
discount:"20%",
image:"https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800",
description:"Wireless gaming controller."
},
{
id:24,
name:"Leather Jacket",
price:129,
oldPrice:179,
rating:"★★★★★",
category:"fashion",
discount:"30%",
image:"https://images.unsplash.com/photo-1520975916090-3105956dac38?w=800",
description:"Premium leather jacket."
}
];

// ================================
// ELEMENTS
// ================================

const productsContainer = document.getElementById("productsContainer");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const productCount = document.getElementById("productCount");

const modal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");

const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalPrice = document.getElementById("modalPrice");
const modalRating = document.getElementById("modalRating");
const modalDescription = document.getElementById("modalDescription");

const cartBtn = document.getElementById("cartBtn");
const mobileCartBtn = document.getElementById("mobileCartBtn");
const closeCart = document.getElementById("closeCart");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");

const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");

const toast = document.getElementById("toast");

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

const backToTop = document.getElementById("backToTop");

// ================================
// STATE
// ================================

let cart = JSON.parse(localStorage.getItem("amazonCart")) || [];
let currentProduct = null;

// ================================
// RENDER PRODUCTS
// ================================

function renderProducts(data){

productsContainer.innerHTML = "";

productCount.textContent =
`${data.length} Products`;

data.forEach(product=>{

productsContainer.innerHTML += `
<div class="product-card"
data-id="${product.id}">

<div class="discount-badge">
${product.discount} OFF
</div>

<div class="product-image">
<img src="${product.image}">
</div>

<div class="product-info">

<h3 class="product-title">
${product.name}
</h3>

<div class="rating">
${product.rating}
</div>

<div class="price-row">
<span class="price">
$${product.price}
</span>

<span class="old-price">
$${product.oldPrice}
</span>
</div>

<button
class="add-btn"
onclick="event.stopPropagation(); addToCart(${product.id})">

Add To Cart

</button>

</div>

</div>
`;
});

attachProductClicks();
}

// ================================
// PRODUCT MODAL
// ================================

function attachProductClicks(){

document.querySelectorAll(".product-card")
.forEach(card=>{

card.addEventListener("click",()=>{

const id = Number(card.dataset.id);

const product =
products.find(p=>p.id===id);

currentProduct = product;

modalImg.src = product.image;
modalTitle.textContent = product.name;
modalPrice.textContent = "$"+product.price;
modalRating.textContent = product.rating;
modalDescription.textContent = product.description;

modal.classList.add("show");

});

});
}

closeModal.addEventListener("click",()=>{

modal.classList.remove("show");

});

modal.addEventListener("click",(e)=>{

if(e.target===modal){

modal.classList.remove("show");

}

});

// ================================
// CART
// ================================

function addToCart(id){

const item =
products.find(p=>p.id===id);

cart.push(item);

saveCart();

showToast();
}

document
.getElementById("addModalCart")
.addEventListener("click",()=>{

if(currentProduct){

cart.push(currentProduct);

saveCart();
showToast();

}

});

function saveCart(){

localStorage.setItem(
"amazonCart",
JSON.stringify(cart)
);

updateCart();

}

function updateCart(){

cartCount.textContent =
cart.length;

cartItems.innerHTML = "";

let total = 0;

cart.forEach((item,index)=>{

total += item.price;

cartItems.innerHTML += `
<div class="cart-item"
style="
display:flex;
gap:10px;
margin-bottom:15px;
">

<img
src="${item.image}"
style="
width:70px;
height:70px;
object-fit:cover;
border-radius:8px;
">

<div style="flex:1">

<h4>${item.name}</h4>

<p>$${item.price}</p>

<button
onclick="removeCartItem(${index})"
style="
border:none;
background:#cc0c39;
color:white;
padding:5px 10px;
border-radius:5px;
margin-top:5px;
">

Remove

</button>

</div>
</div>
`;
});

cartTotal.textContent =
"$"+total.toFixed(2);

}

window.removeCartItem =
function(index){

cart.splice(index,1);

saveCart();

};

// ================================
// DRAWER
// ================================

function openCart(){

cartDrawer.classList.add("open");
overlay.classList.add("show");

}

function closeCartDrawer(){

cartDrawer.classList.remove("open");
overlay.classList.remove("show");

}

cartBtn.addEventListener(
"click",
openCart
);

mobileCartBtn.addEventListener(
"click",
openCart
);

closeCart.addEventListener(
"click",
closeCartDrawer
);

overlay.addEventListener(
"click",
closeCartDrawer
);

// ================================
// SEARCH
// ================================

searchInput.addEventListener("input",()=>{

const value =
searchInput.value.toLowerCase();

const filtered =
products.filter(product=>

product.name
.toLowerCase()
.includes(value)

);

renderProducts(filtered);

});

// ================================
// FILTERS
// ================================

filterButtons.forEach(btn=>{

btn.addEventListener("click",()=>{

filterButtons.forEach(b=>
b.classList.remove("active"));

btn.classList.add("active");

const category =
btn.dataset.category;

if(category==="all"){

renderProducts(products);

return;

}

const filtered =
products.filter(product=>

product.category===category

);

renderProducts(filtered);

});

});

// ================================
// TOAST
// ================================

function showToast(){

toast.classList.add("show");

setTimeout(()=>{

toast.classList.remove("show");

},2000);

}

// ================================
// HERO SLIDER
// ================================

const slides =
document.querySelectorAll(".slide");

const dots =
document.querySelectorAll(".dot");

let currentSlide = 0;

function changeSlide(){

slides.forEach(slide=>
slide.classList.remove("active"));

dots.forEach(dot=>
dot.classList.remove("active"));

currentSlide++;

if(currentSlide>=slides.length){

currentSlide = 0;

}

slides[currentSlide]
.classList.add("active");

dots[currentSlide]
.classList.add("active");

}

setInterval(changeSlide,4000);

// ================================
// MOBILE MENU
// ================================

if(menuBtn){

menuBtn.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});

}

// ================================
// BACK TO TOP
// ================================

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

backToTop.classList.add("show");

}else{

backToTop.classList.remove("show");

}

});

backToTop.addEventListener("click",()=>{

window.scrollTo({
top:0,
behavior:"smooth"
});

});

// ================================
// INIT
// ================================

renderProducts(products);
updateCart();