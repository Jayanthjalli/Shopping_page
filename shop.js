
        const productContainer=document.querySelector(".products-container");
            const cartContainer=document.querySelector(".cart-container")
            const Status=document.querySelector("#status")

        const products=[
            {
                id:1,
                name:"laptop",
                price:50000,

            },
            {
                 id:2,
                name:"Phone",
                price:20000, 
            },
            {
                id:3,
                name:"Tablet",
                price:5000, 
            },
            {
                id:4,
                name:"SmartWatch",
                price:1500, 
            }
        ];

        var cart=[];
 
        products.forEach(function(product){
                     /* <div id="start" class="product-row">
<p>laptop-Rs 5000</p>
<button >Add to Cart</button>       
</div>  */


//or


/* const ProductRow=`<div id="start" class="product-row">
<p>${product.name}- Rs ${product.price}</p>
<button >Add to Cart</button></div> `
productContainer.insertAdjacentHTML("beforeend",ProductRow) */

//or m,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,,
const {id,name,price}=product;//destructing 
divElements=document.createElement("div");
divElements.className="product-row";
divElements.innerHTML=`<p>${name}- Rs ${price}</p>
<button onclick="Addcart(${id})"  >Add to Cart</button>`;
productContainer.appendChild(divElements)
        });



function Addcart(id){
         
    console.log(`${id }` )

    //check if the product is already available in the cart
    const isProduct=cart.some(function(product){
        return product.id===id;
    });
    if(isProduct){
        Update(` item  already added to cart`,"error");

        return;
    }
    const addtoproduct=products.find(function(prod){
       return prod.id===id
});


//console.log(addtoproduct)

    cart.push(addtoproduct);
    console.log(cart)
renderCart();

Update(`${addtoproduct.name} is added successfully`,"sucess");
}
function renderCart(){
    cartContainer.innerHTML=""
    cart.forEach(function(product){
 const {id,name,price}=product;   
  const rowcart  =`<div id="start" class="product-row">
<p>${name}-${price}</p>
<button onclick="pop(${id})">Remove</button>       
</div> `;
cartContainer.insertAdjacentHTML("beforeend",rowcart); });
total=0
for(i=0;i<cart.length;i++){
total=total+cart[i].price
}
let y=document.getElementById("totalprice");
y.innerHTML=`Rs ${total} /-`;
}
    
function Update(msg,type){
        Status.style.display="block";

    if(type==="sucess"){
        Status.style.color="green";
    }
    if(type==="error"){
               Status.style.color="red";
 
    }
Status.textContent=msg;
setTimeout(function(){
    Status.style.display="none";
},3000);
}

function pop(id){
    console.log(id);

 catchCart=cart.filter(function(product){
     result=product.id!==id
    return result
 
 });
console.log(catchCart);
cart=catchCart
renderCart();
}
Erase=document.getElementById("cleardata")
Erase.addEventListener("click",()=>{
    console.log("click");
    cart=[]; //or   cart.length=-0
    renderCart();
})
arrangeData=document.getElementById("sortdata");
arrangeData.addEventListener("click",()=>{
    cart.sort(function(i1,i2){
return i2.price-i1.price;})
renderCart();
    
});
 