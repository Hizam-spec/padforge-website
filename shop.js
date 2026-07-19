let products = JSON.parse(localStorage.getItem("products")) || [];

let box = document.getElementById("products");

for (let i = 0; i < products.length; i++) {

    box.innerHTML += `
    
    <div class="card">

        <img src="${products[i].image}">

        <h3>${products[i].name}</h3>

        <p>AED ${products[i].price}</p>

        <button id="view${i}">
            View Product
        </button>

    </div>
    
    `;

    document.getElementById("view" + i).onclick = function () {
        openProduct(i);
    };

}

function openProduct(index) {

    localStorage.setItem("selectedProduct", index);

    window.location.href = "product.html";

}