// ============================
// CARGAR CARRITO
// ============================

let carrito = JSON.parse(localStorage.getItem("carrito"));

if (!carrito) {
    carrito = [];
}


// ============================
// ELEMENTOS
// ============================

const menuButton = document.getElementById("menuButton");
const closeMenu = document.getElementById("closeMenu");
const sideMenu = document.getElementById("sideMenu");

const cartCount = document.getElementById("cartCount");

const addButtons = document.querySelectorAll(".add-to-cart");

const cartContainer = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

const clearCart = document.getElementById("clearCart");


// ============================
// MENU LATERAL
// ============================

if(menuButton && sideMenu){

menuButton.addEventListener("click", () => {

    sideMenu.classList.add("active");

});

}

if(closeMenu && sideMenu){

closeMenu.addEventListener("click", () => {

    sideMenu.classList.remove("active");

});

}


// ============================
// ACTUALIZAR CONTADOR
// ============================

function actualizarContador(){

    if(cartCount){

        cartCount.textContent = carrito.length;

    }

}

actualizarContador();


addButtons.forEach(button => {

button.addEventListener("click", () => {

const product = button.closest(".product-card");

const nombre = product.querySelector(".product-card__title").textContent;
const precio = product.querySelector(".product-card__price").textContent;
const imagen = product.querySelector("img").src;

const producto = { nombre, precio, imagen };

carrito.push(producto);

localStorage.setItem("carrito", JSON.stringify(carrito));

actualizarContador();


// ===== animacion boton =====

button.classList.add("added");
button.textContent = "Agregado ✔";

setTimeout(() => {

button.classList.remove("added");
button.textContent = "Agregar al carrito";

}, 1200);


// ===== animacion carrito =====

const cartIcon = document.querySelector(".header__cart");

cartIcon.classList.add("bounce");

setTimeout(() => {

cartIcon.classList.remove("bounce");

}, 400);

});

});


// ============================
// MOSTRAR CARRITO
// ============================

function mostrarCarrito(){

if(!cartContainer) return;

cartContainer.innerHTML = "";

carrito.forEach((producto, index) => {

const div = document.createElement("div");

div.classList.add("cart-item");

div.innerHTML = `

<img src="${producto.imagen}" width="80">

<h4>${producto.nombre}</h4>

<p>${producto.precio}</p>

<button class="remove-item" data-index="${index}">
Eliminar
</button>

`;

cartContainer.appendChild(div);

});

calcularTotal();

}

mostrarCarrito();


// ============================
// CALCULAR TOTAL
// ============================

function calcularTotal(){

if(!cartTotal) return;

let total = 0;

carrito.forEach(producto => {

let precio = parseFloat(producto.precio.replace("$",""));

total += precio;

});

cartTotal.textContent = "$" + total.toFixed(2);

}


// ============================
// ELIMINAR PRODUCTO
// ============================

document.addEventListener("click", function(e){

if(e.target.classList.contains("remove-item")){

const index = e.target.dataset.index;

carrito.splice(index,1);

localStorage.setItem("carrito", JSON.stringify(carrito));

mostrarCarrito();

actualizarContador();

}

});


// ============================
// VACIAR CARRITO
// ============================

if(clearCart){

clearCart.addEventListener("click", () => {

carrito = [];

localStorage.removeItem("carrito");

mostrarCarrito();

actualizarContador();

calcularTotal();

});

}


// ============================
// PAGAR
// ============================

document.addEventListener("click", function(e){

if(e.target.classList.contains("cart__pay")){

alert("Compra realizada con éxito 🎉");

carrito = [];

localStorage.removeItem("carrito");

location.reload();

}

});

const filterButtons = document.querySelectorAll(".category-filter");
const products = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {

button.addEventListener("click", () => {

const category = button.dataset.category;

products.forEach(product => {

if(category === "all"){
product.style.display = "block";
}
else if(product.dataset.category === category){
product.style.display = "block";
}
else{
product.style.display = "none";
}

});

});

});
