let products =
JSON.parse(localStorage.getItem("products")) || [];


let box =
document.getElementById("homeProducts");


products.slice(0,3).forEach(product=>{


box.innerHTML += `

<div class="card">


<img src="${product.image}">


<h3>
${product.name}
</h3>


<p>
AED ${product.price}
</p>


<a href="shop.html">

<button>
View Product
</button>

</a>


</div>

`;

});