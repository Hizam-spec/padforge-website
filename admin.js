let products =
JSON.parse(localStorage.getItem("products")) || [];


function addProduct(){


let name =
document.getElementById("productName").value;


let price =
document.getElementById("productPrice").value;


let imageFile =
document.getElementById("productImage").files[0];


let reader = new FileReader();


reader.onload = function(){

let product = {

name:name,
price:price,
image:reader.result

};


products.push(product);


localStorage.setItem(
"products",
JSON.stringify(products)
);


showProducts();


};


reader.readAsDataURL(imageFile);


}



function showProducts(){

let box =
document.getElementById("adminProducts");


box.innerHTML="";


products.forEach((p,index)=>{


box.innerHTML += `

<div class="card">

<img src="${p.image}">

<h3>${p.name}</h3>

<p>AED ${p.price}</p>


<button onclick="deleteProduct(${index})">
Delete
</button>


</div>

`;

});


}



function deleteProduct(index){

products.splice(index,1);


localStorage.setItem(
"products",
JSON.stringify(products)
);


showProducts();

}


showProducts();