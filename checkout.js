/* =========================================
   NEXORA TECH - CHECKOUT PAGE
========================================= */

// Get the checkout elements from HTML
const checkoutItemsContainer = document.getElementById("checkoutItems");
const checkoutSubtotal = document.getElementById("checkoutSubtotal");
const checkoutShipping = document.getElementById("checkoutShipping");
const checkoutTotal = document.getElementById("checkoutTotal");


// Get the order success modal elements
const orderSuccessModal = document.getElementById("orderSuccessModal");
const successOrderNumber = document.getElementById("successOrderNumber");
const continueShoppingButton = document.getElementById("continueShoppingButton");



// ===================== LOAD CART FROM LOCAL STORAGE =====================

// Get the cart saved by the dashboard
const savedCart = localStorage.getItem("shopCart");

// Convert the saved string back into an array
let checkoutCart = [];

if (savedCart) {
    checkoutCart = JSON.parse(savedCart);
}

// ===================== DISPLAY CHECKOUT SUMMARY =====================

function displayCheckoutSummary() {

    // Clear the container before displaying products
    checkoutItemsContainer.innerHTML = "";

    // Check if the cart is empty
    if (checkoutCart.length === 0) {

        checkoutItemsContainer.innerHTML = "<p>Your cart is empty.</p>";

        checkoutSubtotal.textContent = "$0.00";
        checkoutShipping.textContent = "$0.00";
        checkoutTotal.textContent = "$0.00";

        return;
    }

    // Variable to keep track of the subtotal
    let subtotal = 0;

    // Loop through every product in the cart
checkoutCart.forEach(function(product) {

    // Calculate the total price for this product
    const productTotal = product.price * product.quantity;

    // Add the product total to the subtotal
    subtotal += productTotal;

    
// Create a container for the product
const checkoutItem = document.createElement("div");

// Add a CSS class to the container
checkoutItem.classList.add("checkout-item");

// Create the product image element
const productImage = document.createElement("img");

// Set the image source
productImage.src = product.image;

// Set alternative text
productImage.alt = product.name;

// Add a CSS class
productImage.classList.add("checkout-product-image");

// Create a container for product information
const productInfo = document.createElement("div");

// Add a CSS class
productInfo.classList.add("checkout-product-info");

// Create the product name element
const productName = document.createElement("h3");

// Set the product name
productName.textContent = product.name;

// Add a CSS class
productName.classList.add("checkout-product-name");

// Create the product quantity element
const productQuantity = document.createElement("p");

// Display the quantity
productQuantity.textContent = "Quantity: " + product.quantity;

// Add a CSS class
productQuantity.classList.add("checkout-product-quantity");

// Create the product price element
const productPrice = document.createElement("p");

// Display the total price for this product
productPrice.textContent = "$" + productTotal.toFixed(2);

// Add a CSS class
productPrice.classList.add("checkout-product-price");

// Add product details to the information container
productInfo.appendChild(productName);
productInfo.appendChild(productQuantity);
productInfo.appendChild(productPrice);

// Add the product image to the product container
checkoutItem.appendChild(productImage);

// Add the product information to the product container
checkoutItem.appendChild(productInfo);

// Display the product inside the checkout items container
checkoutItemsContainer.appendChild(checkoutItem);



});


// Set the shipping cost
const shippingCost = 10;

// Calculate the final total
const total = subtotal + shippingCost;

// Display the subtotal
checkoutSubtotal.textContent = "$" + subtotal.toFixed(2);

// Display the shipping cost
checkoutShipping.textContent = "$" + shippingCost.toFixed(2);

// Display the final total
checkoutTotal.textContent = "$" + total.toFixed(2);

}

// Display the checkout summary when the page loads
displayCheckoutSummary();


// ===================== CHECKOUT FORM SUBMISSION =====================

// Select the checkout form
const checkoutForm = document.getElementById("checkoutForm");

// Listen for checkout form submission
checkoutForm.addEventListener("submit", function(event) {

    // Prevent the browser from refreshing the page
    event.preventDefault();

    // Check if the shopping cart is empty
if (checkoutCart.length === 0) {

    alert("Your shopping cart is empty. Please add products before placing an order.");

    return;
}

    
// Calculate the order subtotal
const orderSubtotal = checkoutCart.reduce(function(sum, product) {
    return sum + (product.price * product.quantity);
}, 0);

// Calculate shipping
const shippingCost = checkoutCart.length > 0 ? 10 : 0;

// Calculate the final order total
const orderTotal = orderSubtotal + shippingCost;

    // Get customer information from the form
const customerName = document.getElementById("customerName").value;

const customerEmail = document.getElementById("customerEmail").value;

const customerPhone = document.getElementById("customerPhone").value;

const customerAddress = document.getElementById("customerAddress").value;

// Get the selected payment method
const selectedPayment = document.querySelector(
    'input[name="paymentMethod"]:checked'
);

// Retrieve the selected payment value
const paymentMethod = selectedPayment.value;

// Generate a unique order number
const orderNumber = "NX-" + Date.now();

// Create the order object
const order = {

    orderNumber: orderNumber,
    customerName: customerName,
    customerEmail: customerEmail,
    customerPhone: customerPhone,
    customerAddress: customerAddress,
    paymentMethod: paymentMethod,
    items: checkoutCart,
    subtotal: orderSubtotal,
    shipping: shippingCost,
    total: orderTotal,
    date: new Date().toLocaleString(),
    status: "Pending"

};

// Get previously saved orders
let orders = JSON.parse(localStorage.getItem("nexoraOrders")) || [];

// Add the new order to the orders array
orders.push(order);

// Save the updated orders array
localStorage.setItem("nexoraOrders", JSON.stringify(orders));

// Clear the shopping cart after successful order placement
localStorage.removeItem("shopCart");

// Empty the checkout cart in memory
checkoutCart = [];

// Refresh the checkout summary
displayCheckoutSummary();

// Display the generated order number
successOrderNumber.textContent = orderNumber;

// Show the success modal
orderSuccessModal.classList.add("show");

    console.log("Checkout form submitted!");

});


/* =========================================
   CONTINUE SHOPPING BUTTON
========================================= */

continueShoppingButton.addEventListener("click", function() {

    // Redirect the customer to the main store
    window.location.href = "index.html";

});
