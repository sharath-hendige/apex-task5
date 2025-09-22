// Show alert on button click
function showMessage() {
  alert("Welcome to Apex Store! Let's explore products.");
}

// Cart functionality (basic)
let cart = [];

function addToCart(productName) {
  cart.push(productName);
  alert(productName + " added to cart! Total items: " + cart.length);
  console.log(cart);
}
