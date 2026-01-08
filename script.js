document.addEventListener('DOMContentLoaded',()=>{
    


    products=[
     {
        id:1, name:"Watch", price:10
     },
     {
        id:2, name:"Hat", price:15
     },
     {
        id:3, name:"Shoe", price:20
     },
     
] 

const cart = [];

const productsList = document.getElementById("products-list");

const cartItems = document.getElementById("cart-items");

const emptyCartMessage = document.getElementById("empty-cart-message");

const checkoutBox = document.getElementById("checkout");

const totalValue = document.getElementById("total-value");

const checkoutBtn = document.getElementById("checkout-btn");

products.forEach((product)=>{
   
const productDiv = document.createElement("div");

productDiv.classList.add("product");

productDiv.innerHTML = `
  <span>${product.name} - $${product.price.toFixed(2)}</span>

  <button data-id="${product.id}">Add to cart</button>

`;

productsList.appendChild(productDiv);

});

productsList.addEventListener('click',(e)=>{

   if(e.target.tagName === "BUTTON"){
     const productId = parseInt(e.target.getAttribute("data-id"));
     
     const product = products.find((p)=> p.id === productId);

     addToCart(product);

   }

});

function addToCart(product){
    cart.push(product);
    renderCart();
}

function renderCart(){
   cartItems.innerText = "";
   let totalPrice = 0;

   if(cart.length > 0){
    emptyCartMessage.classList.add("hidden");

    checkoutBox.classList.remove("hidden");

    cart.forEach((item,index)=>{
       
        totalPrice += item.price;

        const cartItem = document.createElement("div");

        cartItem.classList.add("cart");

        cartItem.innerHTML =
        `
        <span>${item.name} - $${item.price.toFixed(2)}</span>

        <button id="remove-btn" data-id = "${item.id}">Remove</button>
        `;

        cartItems.appendChild(cartItem);

        totalValue.textContent = 
        `
         $${totalPrice.toFixed(2)}
        `;

    });


   }
   else{
        
    emptyCartMessage.classList.remove('hidden');
    totalValue.textContent = `$0.00`;

   }
}

checkoutBtn.addEventListener('click',()=>{
    cart.length=0;
    alert("Checkout Succesfully");
    renderCart();
});

cartItems.addEventListener('click',(e)=>{
    if(e.target.tagName === "BUTTON"){
        const itemRemovedId = parseInt(e.target.getAttribute("data-id"));
      const itemRemoved = cart.find((p)=> itemRemovedId === p.id);
      removeCartItem(itemRemoved);

    }

});

function removeCartItem(item)
{
    let index = cart.indexOf(item);
    if(index !== -1){
        cart.splice(index,1);

    }
    console.log(cart);
    renderCart();
    

}





});