/* =========================================
   NEXORA TECH - SHOPPING DASHBOARD
========================================= */

// Shopping cart array
let cart = [];

// ===================== SAVE CART TO LOCAL STORAGE =====================
function saveCart() {

    // Convert the cart array into a string and save it
    localStorage.setItem("shopCart", JSON.stringify(cart));

}

// ===================== LOAD CART FROM LOCAL STORAGE =====================
function loadCart() {

    // Get the saved cart from localStorage
    const savedCart = localStorage.getItem("shopCart");

    // Convert the saved string back into an array
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }

}

// Select all Add to Cart buttons
const addToCartButtons = document.querySelectorAll(".add-cart-button");
const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.querySelector(".cart-count");
const cartSubtotal = document.getElementById("cartSubtotal");
const cartTotal = document.getElementById("cartTotal");

// Select the Product Search elements
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

// Select all Product Cards
const productCards = document.querySelectorAll(".product-card");

// Select Dashboard Statistics elements
const totalOrdersElement = document.getElementById("totalOrders");
const totalRevenueElement = document.getElementById("totalRevenue");
const totalProductsElement = document.getElementById("totalProducts");
const totalCustomersElement = document.getElementById("totalCustomers");

// Select the Hero Shop Now button
const heroShopNow = document.getElementById("heroShopNow");

// Navigate to the Products page when clicked
heroShopNow.addEventListener("click", function() {
    window.location.href = "products.html";
});

// Update all Dashboard Statistics
function updateDashboardStatistics() {

// Get saved orders from localStorage
let dashboardOrders = JSON.parse(localStorage.getItem("nexoraOrders")) || [];

// Count the total number of orders
const totalOrders = dashboardOrders.length;

// Display the total orders on the dashboard
totalOrdersElement.textContent = totalOrders;

// Calculate the total revenue from all orders
const totalRevenue = dashboardOrders.reduce(function(total, order) {

    return total + order.total;

}, 0);

// Display total revenue on the dashboard
totalRevenueElement.textContent = "$" + totalRevenue.toFixed(2);

// Count the total products in the store
const totalProducts = productCards.length;

// Display total products on the dashboard
totalProductsElement.textContent = totalProducts;

// Create an empty Set for unique customers
const uniqueCustomers = new Set();

// Loop through all saved orders
dashboardOrders.forEach(function(order) {

// Add the customer name to the Set
    uniqueCustomers.add(order.customerName);

});

// Count the unique customers
const totalCustomers = uniqueCustomers.size;

// Display total customers on the dashboard
totalCustomersElement.textContent = totalCustomers;

}

updateDashboardStatistics();

// Function to search products
function searchProducts() {

    // Get the text entered by the customer
    const searchText = searchInput.value.toLowerCase().trim();

    // Loop through all Product Cards
    productCards.forEach(function(card) {

        // Get the product name
        const productName = card.querySelector("h3").textContent.toLowerCase();

        // Check whether the product name contains the search text
const matchesSearch = productName.includes(searchText);

// Show matching products and hide non-matching products
card.style.display = matchesSearch ? "" : "none";

    });

}

// Listen for clicks on the Search button
searchButton.addEventListener("click", searchProducts);

// Search products as the customer types
searchInput.addEventListener("input", searchProducts);


addToCartButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        // Get the product details from the button's data attributes
        const productName = button.dataset.name;
        const productPrice = Number(button.dataset.price);

        // Get the image belonging to the selected product
        const productImage = button.closest(".product-card")
        .querySelector("img")
        .getAttribute("src");

        

        // Create a product object
        const product = {
            name: productName,
            price: productPrice,
            image: productImage
        };

      // Check if the product already exists in the cart

        const existingProduct = cart.find(function(item) {
          return item.name === product.name;
        });

        if (existingProduct) {
    existingProduct.quantity++;
        } else {
    product.quantity = 1;
    cart.push(product);
   }

        console.log(cart);
        console.log("Total products: " + cart.length);

        saveCart();
        displayCart();

        

    });
});


// ===================== FUNCTION TO DISPLAY CART ITEMS =====================
function displayCart() {

    // Clear the cart container before displaying products
    cartItemsContainer.innerHTML = "";
    console.log("Cart length:", cart.length);
    if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Your cart is empty.</p>";

    cartCount.textContent = "0 Items";
    cartSubtotal.textContent = "$0.00";
    cartTotal.textContent = "$0.00";

    return;
}

    cart.forEach(function(product) {
        
        // Create a new div for each product
        const cartItem = document.createElement("div");
        cartItem.classList.add("cart-item");
        cartItem.innerHTML = `
    <div class="cart-item-image">
        <img src="${product.image}" alt="${product.name}">
    </div>

    <div class="cart-item-info">
        <h3>${product.name}</h3>
        <p>Quantity: ${product.quantity}</p>
        <strong>$${(product.price * product.quantity).toFixed(2)}</strong>

        <button class="remove-cart-button" data-name="${product.name}">
             Remove
       </button>

    </div>
    
    `;
        cartItemsContainer.appendChild(cartItem);

        // Add event listener to the remove button
        const removeButton = cartItem.querySelector(".remove-cart-button");

        removeButton.textContent = "-";
        removeButton.addEventListener("click", function() {
            
            const productName = removeButton.dataset.name;
            
           
            const selectedProduct = cart.find(function(product) {
            return product.name === productName;
          });

          selectedProduct.quantity--;

          if (selectedProduct.quantity === 0) {
               cart = cart.filter(function(product) {
              return product.name !== productName;
        });
        
       }
            saveCart();
            displayCart();

});

});


      // Calculate the total quantity of all products
         const totalItems = cart.reduce(function(total, product) {
         return total + product.quantity;
}, 0);

        cartCount.textContent = totalItems + " Items";

// Calculate the subtotal
const subtotal = cart.reduce(function(total, product) {
    return total + (product.price * product.quantity);
}, 0);

// Update the subtotal
cartSubtotal.textContent = "$" + subtotal.toFixed(2);

// Calculate the grand total
const shippingCost = 10;

cartTotal.textContent = "$" + (subtotal + shippingCost).toFixed(2);
}

loadCart();

displayCart();


/* =========================================
   NEXORA TECH - RECENT ORDERS
========================================= */

// Select the recent orders container
const recentOrdersContainer = document.getElementById("recentOrdersContainer");

// Retrieve previously saved orders from Local Storage
let savedOrders = JSON.parse(localStorage.getItem("nexoraOrders")) || [];

console.log("Saved Orders:", savedOrders);
console.log("Number of Orders:", savedOrders.length);

// Function to display recent orders
function displayRecentOrders() {

    // Clear the container before displaying orders
    recentOrdersContainer.innerHTML = "";

    // Check if there are no saved orders
if (savedOrders.length === 0) {

    recentOrdersContainer.innerHTML = "<p>No orders yet.</p>";

    return;
}

// Loop through each saved order
    savedOrders.slice(-4).reverse().forEach(function(order) {

// Create the main order card
     const orderCard = document.createElement("div");

// Add the CSS class
    orderCard.classList.add("recent-order");

    // Create the order image container
const orderImageContainer = document.createElement("div");

// Add its CSS class
orderImageContainer.classList.add("recent-order-image");

// Create the product image element
const orderImage = document.createElement("img");

// Get the first product's image from the order
orderImage.src = order.items[0].image;

// Add alternative text
orderImage.alt = order.items[0].name;

// Add the product image to its container
orderImageContainer.appendChild(orderImage);

// Add the image container to the order card
orderCard.appendChild(orderImageContainer);

// Create the order information container
const orderInfo = document.createElement("div");

// Add its CSS class
orderInfo.classList.add("recent-order-info");

// Create the order number heading
const orderNumber = document.createElement("h3");

// Display the actual order number
orderNumber.textContent = "Order #" + order.orderNumber;

// Create the order status element
const orderStatus = document.createElement("span");

// Add the base order status class
orderStatus.classList.add("order-status");

// Add a status-specific CSS class
orderStatus.classList.add(order.status.toLowerCase());

// Display the actual order status
orderStatus.textContent = order.status;

// Add the order number to the information container
orderInfo.appendChild(orderNumber);

// Add the order status to the information container
orderInfo.appendChild(orderStatus);

// Create the order date element
const orderDate = document.createElement("p");

// Display the date when the order was placed
orderDate.textContent = order.date;

// Add the order date to the information container
orderInfo.appendChild(orderDate);

// Create the order total element
const orderTotal = document.createElement("strong");

// Display the order's total amount
orderTotal.textContent = "$" + order.total.toFixed(2);

// Add the order information to the order card
orderCard.appendChild(orderInfo);

// Add the order total to the order card
orderCard.appendChild(orderTotal);

// Open order details when the card is clicked
orderCard.addEventListener("click", function() {
    openOrderDetails(order);
});

// Add the completed order card to the Recent Orders section
recentOrdersContainer.appendChild(orderCard);

});

}

// Select the Order Details modal elements
const orderDetailsModal = document.getElementById("orderDetailsModal");
const closeOrderDetailsButton = document.getElementById("closeOrderDetails");
const orderDetailsBody = document.getElementById("orderDetailsBody");

// Close the Order Details modal when the close button is clicked
closeOrderDetailsButton.addEventListener("click", function() {

    // Hide the modal
    orderDetailsModal.classList.remove("show");

});




// Function to open the Order Details modal
function openOrderDetails(order) {

    // Display the modal
orderDetailsModal.classList.add("show");

    // Display the order number
orderDetailsBody.innerHTML = `
    <h3>Order #${order.orderNumber}</h3>
`;

// Display customer information
orderDetailsBody.innerHTML += `
    <div class="order-customer-info">
        <h3>Customer Information</h3>

        <p><strong>Name:</strong> ${order.customerName}</p>
        <p><strong>Email:</strong> ${order.customerEmail}</p>
        <p><strong>Phone:</strong> ${order.customerPhone}</p>
        <p><strong>Address:</strong> ${order.customerAddress}</p>
    </div>
`;

// Display payment information
orderDetailsBody.innerHTML += `
    <div class="order-payment-info">
        <h3>Payment Information</h3>

        <p><strong>Payment Method:</strong> ${order.paymentMethod}</p>
        <p><strong>Payment Status:</strong> ${order.status}</p>
    </div>
`;

// Display the products heading
orderDetailsBody.innerHTML += `
    <div class="order-products-info">
        <h3>Ordered Products</h3>
    </div>
`;

// Loop through all products in the order
order.items.forEach(function(product) {

    // Calculate the total price for this product
    const productTotal = product.price * product.quantity;

    // Display product information
    orderDetailsBody.innerHTML += `
        <div class="order-product-item">

            <!-- Product image -->
            <img src="${product.image}" alt="${product.name}" width="80">

            <!-- Product details -->
            <div class="order-product-info">

                <h4>${product.name}</h4>

                <p><strong>Quantity:</strong> ${product.quantity}</p>

                <p><strong>Unit Price:</strong> $${product.price.toFixed(2)}</p>

                <p><strong>Product Total:</strong> $${productTotal.toFixed(2)}</p>

            </div>

        </div>
    `;

});


 // Display the order summary
orderDetailsBody.innerHTML += `
    <div class="order-details-summary">

        <h3>Order Summary</h3>

        <!-- Subtotal -->
        <div class="order-summary-row">
            <span>Subtotal</span>
            <strong>$${order.subtotal.toFixed(2)}</strong>
        </div>

        <!-- Shipping -->
        <div class="order-summary-row">
            <span>Shipping</span>
            <strong>$${order.shipping.toFixed(2)}</strong>
        </div>

        <!-- Final Total -->
        <div class="order-summary-total">
            <span>Total</span>
            <strong>$${order.total.toFixed(2)}</strong>
        </div>

    </div>
`;


// Create the order status management section
orderDetailsBody.innerHTML += `
    <div class="order-status-management">
        <h3>Update Order Status</h3>

        <select id="orderStatusSelect">
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
        </select>
    </div>
`;

// Select the newly created dropdown
const orderStatusSelect = document.getElementById("orderStatusSelect");

// Display the current order status
orderStatusSelect.value = order.status;

// Listen for changes to the order status
orderStatusSelect.addEventListener("change", function() {

    // Get the newly selected status
    const newStatus = orderStatusSelect.value;

    // Update the order status
order.status = newStatus;

// Save updated orders to Local Storage
localStorage.setItem("nexoraOrders", JSON.stringify(savedOrders));

// Refresh Dashboard Statistics
updateDashboardStatistics();

// Refresh Recent Orders with the updated status
displayRecentOrders();

console.log(order);

});

}

// Listen for changes to the order status
orderStatusSelect.addEventListener("change", function() {

    console.log(orderStatusSelect.value);

});


displayRecentOrders();

// Listen for changes to Local Storage
window.addEventListener("storage", function(event) {

    console.log("Storage event detected:", event.key);

    // Check if the orders data has changed
    if (event.key === "nexoraOrders") {

        // Refresh Dashboard Statistics
        updateDashboardStatistics();

    }

});
