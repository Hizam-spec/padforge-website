let cart = JSON.parse(localStorage.getItem("cart")) || [];

let box = document.getElementById("cart");
let totalBox = document.getElementById("total");

let total = 0;
let message = "Hello Pad Forge, I want to order:%0A%0A";


if(cart.length === 0){

box.innerHTML = "<h2>Your cart is empty</h2>";

}
else{


cart.forEach((item,index)=>{


total += Number(item.price);


box.innerHTML += `

<div class="card">

<img src="${item.image}">

<h3>${item.name}</h3>

<p>AED ${item.price}</p>


<button onclick="removeItem(${index})">
Remove
</button>


</div>

`;


message += item.name + 
" - AED " + 
item.price + 
"%0A";


});


totalBox.innerHTML = 
"Total: AED " + total;


}



function removeItem(index){

cart.splice(index,1);


localStorage.setItem(
"cart",
JSON.stringify(cart)
);


location.reload();

}



function orderWhatsApp(){

let phone = "971589042832";


window.open(
"https://wa.me/" + phone + "?text=" + message
);


}