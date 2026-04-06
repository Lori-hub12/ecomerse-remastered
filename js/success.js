// =============================
// NUMERO DE PEDIDO
// =============================

let orderNumber = localStorage.getItem("orderId");

if(!orderNumber){

orderNumber = "GS-" + new Date().getFullYear() + "-" + Math.floor(Math.random()*100000);

}


// =============================
// MOSTRAR NUMERO
// =============================

const orderElement = document.getElementById("orderNumber");

if(orderElement){

orderElement.textContent = orderNumber;

}


// =============================
// MOSTRAR FECHA
// =============================

const dateElement = document.getElementById("orderDate");

if(dateElement){

const today = new Date();

const date = today.toLocaleDateString("es-ES");

dateElement.textContent = date;

}


// =============================
// LIMPIAR CARRITO
// =============================

localStorage.removeItem("carrito");


// =============================
// LIMPIAR ORDER ID DESPUES
// =============================

setTimeout(()=>{

localStorage.removeItem("orderId");

},2000);