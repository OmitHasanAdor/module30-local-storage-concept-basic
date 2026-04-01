const addToCart=()=>{
    const productInput=document.getElementById('product')
    const productValue=productInput.value 
    const quantityInput=document.getElementById('quantity')
    const quantityValue=parseInt(quantityInput.value)

    console.log(productValue,quantityValue)
// Validation check
    if (!productValue || isNaN(quantityValue)) {
        alert("Please enter both product name and quantity!");
        return;
    } 


    displayProduct(productValue,quantityValue)
    addToCartLS(productValue,quantityValue)

    displayProductfromLS();

    productInput.value =''
    quantityInput.value =''
  
}

const displayProduct=(productValue,quantityValue)=>{
    const productCont=document.getElementById('productCont')
    const li=document.createElement('li')
    li.innerText=`Product : ${productValue} Quantity : ${quantityValue}`
    productCont.appendChild(li)
}

const getCart=()=>{
    let cart ={}
const cartJSON=localStorage.getItem('cart')
if (cartJSON) {
    cart=JSON.parse(cartJSON)
}
    return cart

}

const addToCartLS =(productValue,quantityValue)=>{
const cart =getCart()
if (cart[productValue]) {
    cart[productValue]=cart[productValue]+quantityValue
} else {
    cart[productValue]=quantityValue
}
// cart[productValue]=quantityValue
// console.log(cart)
localStorage.setItem('cart',JSON.stringify(cart))
}

// displayProductfromLS
const displayProductfromLS=()=>{

const productCont = document.getElementById('productCont');
    productCont.innerHTML = '';

    const cart=getCart()
    for (const cartElem  in cart) {
       const quantity=cart[cartElem]
    //    console.log(product)
        displayProduct(cartElem,quantity)
    }
}
displayProductfromLS()

