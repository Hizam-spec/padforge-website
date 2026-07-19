let products =
JSON.parse(localStorage.getItem("products")) || [];


let id =
localStorage.getItem("selectedProduct");


let product =
products[id];


let box =
document.getElementById("productDetails");



box.innerHTML = `

<div class="card product-large">


<img src="${product.image}">


<h1>${product.name}</h1>


<h2>AED ${product.price}</h2>


<p>
Premium gaming product from Pad Forge UAE.
</p>


<button onclick="addCart()">
Add To Cart
</button>


</div>

`;



function addCart(){

let cart =
JSON.parse(localStorage.getItem("cart")) || [];


cart.push(product);


localStorage.setItem(
"cart",
JSON.stringify(cart)
);


alert("Added to cart ✅");

}