// ==========================
// CARGAR CARRITO
// ==========================

let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const container = document.getElementById("checkoutItems");
const totalElement = document.getElementById("checkoutTotal");

function cargarCheckout(){

if(carrito.length === 0){

container.innerHTML = "<p>No hay productos en el carrito.</p>";
totalElement.textContent = "$0.00";

return;

}

container.innerHTML = "";

let total = 0;

carrito.forEach(producto => {

const div = document.createElement("div");

div.classList.add("checkout-item");

div.innerHTML = `
<p>${producto.nombre}</p>
<p>${producto.precio}</p>
`;

container.appendChild(div);

let precio = parseFloat(producto.precio.replace(/[^0-9.]/g,""));

total += precio;

});

totalElement.textContent = "$" + total.toFixed(2);

}

cargarCheckout();

