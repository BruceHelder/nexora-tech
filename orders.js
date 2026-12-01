
/* =========================================
   NEXORA TECH - ALL ORDERS PAGE
========================================= */

// Select the All Orders container
const allOrdersContainer = document.getElementById("allOrdersContainer");

// Select the Orders Counter
const ordersCount = document.getElementById("ordersCount");


// Select the Orders Search Input
const orderSearchInput = document.getElementById("orderSearchInput");

// Select the Order Status Filter
const orderStatusFilter = document.getElementById("orderStatusFilter");


// Function to search and filter orders
function applyOrderFilters() {

    // Get the search text
    const searchText = orderSearchInput.value.toLowerCase();

    // Get the selected order status
    const selectedStatus = orderStatusFilter.value;
    console.log("Selected Status:", selectedStatus);
console.log("Saved Order Statuses:", allOrders.map(function(order) {
    return order.status;
}));

    // Filter orders
    const filteredOrders = allOrders.filter(function(order) {

        // Check the order number and customer name
        const matchesSearch =
            order.orderNumber.toLowerCase().includes(searchText) ||
            order.customerName.toLowerCase().includes(searchText);

        // Check the selected status
        const matchesStatus =
            selectedStatus === "All" ||
            order.status === selectedStatus;

        // Both conditions must be true
        return matchesSearch && matchesStatus;

    });

    // Update the number of matching orders
ordersCount.textContent = filteredOrders.length +
    (filteredOrders.length === 1 ? " Order Found" : " Orders Found");

    // Display matching orders
    displayAllOrders(filteredOrders);
}

// Listen for search input
orderSearchInput.addEventListener("input", applyOrderFilters);

// Listen for status selection
orderStatusFilter.addEventListener("change", applyOrderFilters);





// Retrieve all saved orders from Local Storage
let allOrders = JSON.parse(localStorage.getItem("nexoraOrders")) || [];

// Select the Order Status Summary Counters
const pendingCount = document.getElementById("pendingCount");
const processingCount = document.getElementById("processingCount");
const shippedCount = document.getElementById("shippedCount");
const deliveredCount = document.getElementById("deliveredCount");

// Function to update Order Summary Counters
function updateOrderSummary() {
// Count all Pending Orders
const pendingOrders = allOrders.filter(function(order) {
    return order.status === "Pending";
});

// reduce count Pending orders
const pendingTotal = pendingOrders.reduce(function(total, order){
    return total + 1;
}, 0);

// count all Processing
const processingOrders = allOrders.filter(function(order){
    return order.status === "Processing";
});

// reduce count Processing orders
const processingTotal = processingOrders.reduce(function(total, order){
    return total +1;
}, 0);

// count all Shipped orders
const shippedOrders = allOrders.filter(function(order){
    return order.status === "Shipped";
});

// reduce count Shipped orders
const shippedTotal = shippedOrders.reduce(function(total, order){
    return total + 1;
}, 0);

// count all Delivered orders
const deliveredOrders = allOrders.filter(function(order){
    return order.status === "Delivered";
})

// reduce count Delivered orders
const deliveredTotal = deliveredOrders.reduce(function(total, order){
    return total + 1;
}, 0);

// Display order totals in the summary cards
pendingCount.textContent = pendingTotal;
processingCount.textContent = processingTotal;
shippedCount.textContent = shippedTotal;
deliveredCount.textContent = deliveredTotal;

};
// Update summary when the page loads
updateOrderSummary();


// Select the Order Details modal elements
const orderDetailsModal = document.getElementById("orderDetailsModal");
const closeOrderDetailsButton = document.getElementById("closeOrderDetails");
const orderDetailsBody = document.getElementById("orderDetailsBody");

// Select the Edit Order modal elements
const editOrderModal = document.getElementById("editOrderModal");
const editOrderForm = document.getElementById("editOrderForm");

// Select the Edit Order input fields
const editCustomerName = document.getElementById("editCustomerName");
const editCustomerEmail = document.getElementById("editCustomerEmail");
const editCustomerPhone = document.getElementById("editCustomerPhone");
const editCustomerAddress = document.getElementById("editCustomerAddress");

// Select the Cancel Edit button
const cancelEditOrderButton = document.getElementById("cancelEditOrder");

// Store the order currently being edited
let selectedOrder = null;

// Function to display all saved orders
function displayAllOrders(ordersToDisplay = allOrders) {

    // Clear the container before displaying orders
    allOrdersContainer.innerHTML = "";

// Check if there are no matching orders
if (ordersToDisplay.length === 0) {

    allOrdersContainer.innerHTML = "<p>No matching orders found.</p>";

    return;
}


// Loop through all saved orders
ordersToDisplay.forEach(function(order) {

    // Create the main order card
    const orderCard = document.createElement("div");

    // Add a CSS class to the card
    orderCard.classList.add("all-order-card");


// Create the order number heading
const orderNumber = document.createElement("h3");

// Display the order number
orderNumber.textContent = "Order #" + order.orderNumber;

// Add the order number to the order card
orderCard.appendChild(orderNumber);


// Create the customer name element
const customerName = document.createElement("p");

// Display the customer's name
customerName.textContent = "Customer: " + order.customerName;

// Add the customer name to the order card
orderCard.appendChild(customerName);



// Create the order date element
const orderDate = document.createElement("p");

// Display the order date
orderDate.textContent = "Date: " + order.date;

// Add the order date to the order card
orderCard.appendChild(orderDate);


// Create the order total element
const orderTotal = document.createElement("strong");

// Display the order total
orderTotal.textContent = "Total: $" + order.total.toFixed(2);

// Add the order total to the order card
orderCard.appendChild(orderTotal);


// Create the order status element
const orderStatus = document.createElement("span");

// Add the status CSS class
orderStatus.classList.add("order-status");

// Add a class based on the current order status
orderStatus.classList.add(order.status.toLowerCase());

// Display the order status
orderStatus.textContent = order.status;

// Add the status to the order card
orderCard.appendChild(orderStatus);


// Open Order Details when an order card is clicked
orderCard.addEventListener("click", function() {

    // Open the selected order
    openOrderDetails(order);

});

// Create Delete Button
const deleteButton = document.createElement("button");

// Add CSS class
deleteButton.classList.add("delete-order-button");

// Set button text
deleteButton.textContent = "Delete Order";

// Add button to the order card
orderCard.appendChild(deleteButton);

// Edit button
const editButton = document.createElement("button");
editButton.classList.add("edit-order-button");
editButton.textContent = "Edit Order";
orderCard.appendChild(editButton);

// Listen for clicks on the Edit Button
editButton.addEventListener("click", function(event) {

    // Prevent the order card from opening its details modal
    event.stopPropagation();

    // Remember which order we're editing
    selectedOrder = order;

    // Fill the form with the existing customer information
    editCustomerName.value = order.customerName;
    editCustomerEmail.value = order.customerEmail;
    editCustomerPhone.value = order.customerPhone;
    editCustomerAddress.value = order.customerAddress;

    // Open the Edit Order modal
    editOrderModal.classList.add("show");

});


// Add the completed order card to the All Orders container
allOrdersContainer.appendChild(orderCard);

// Listen for clicks on the Delete Button
deleteButton.addEventListener("click", function(event) {

    // Prevent the order card click event
    event.stopPropagation();

    // Ask the user to confirm deletion
const confirmDelete = confirm("Are you sure you want to delete this order?");

// Check if the user confirmed deletion
if (confirmDelete) {

    allOrders = allOrders.filter(function(savedOrder) {
        return savedOrder.orderNumber !== order.orderNumber;
    });

    // Save updated orders
    localStorage.setItem("nexoraOrders", JSON.stringify(allOrders));

    // Refresh the orders list
    applyOrderFilters();

    // Update summary counters
    updateOrderSummary();

}

});

});

}


// Display all orders when the page loads
applyOrderFilters();



// Function to open the Order Details modal
function openOrderDetails(order) {

    // Show the modal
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


// Display the ordered products heading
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


// Select the newly created status dropdown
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
    localStorage.setItem("nexoraOrders", JSON.stringify(allOrders));

    // Refresh the All Orders cards
    displayAllOrders();
    updateOrderSummary();

});

}

// ========================= CLOSE MODEAL ========================

// Close the Order Details modal
closeOrderDetailsButton.addEventListener("click", function() {

    // Hide the modal
    orderDetailsModal.classList.remove("show");

});

// Close the modal when clicking outside its content
orderDetailsModal.addEventListener("click", function(event) {

    if (event.target === orderDetailsModal) {
        orderDetailsModal.classList.remove("show");
    }

});

// Close the Edit Order modal when clicking outside its content
editOrderModal.addEventListener("click", function(event) {

    if (event.target === editOrderModal) {

        // Close the modal
        editOrderModal.classList.remove("show");

        // Clear the selected order
        selectedOrder = null;

        // Reset the form
        editOrderForm.reset();

    }

});

// Close modals when pressing the Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        // Close Order Details modal
        orderDetailsModal.classList.remove("show");

        // Close Edit Order modal
        editOrderModal.classList.remove("show");

        // Clear the selected order
        selectedOrder = null;

        // Reset the Edit Order form
        editOrderForm.reset();

    }

});

// ======================= FORM SUBMISSION =========================

// Listen for changes in Local Storage from other tabs
window.addEventListener("storage", function(event) {

    // Check if the orders data has changed
    if (event.key === "nexoraOrders") {

        // Update the saved orders
        allOrders = JSON.parse(event.newValue) || [];

        // Refresh the orders list
        applyOrderFilters();

        // Refresh the summary counters
        updateOrderSummary();
    }

});

// Listen for Edit Order form submission
editOrderForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Update the selected order with the new form values
    selectedOrder.customerName = editCustomerName.value.trim();
    selectedOrder.customerEmail = editCustomerEmail.value.trim();
    selectedOrder.customerPhone = editCustomerPhone.value.trim();
    selectedOrder.customerAddress = editCustomerAddress.value.trim();

    // Save the updated orders to Local Storage
    localStorage.setItem("nexoraOrders", JSON.stringify(allOrders));

    // Refresh the orders list using the current search and status filters
    applyOrderFilters();

    // Update summary counters
    updateOrderSummary();

    // Close the Edit Order modal
    editOrderModal.classList.remove("show");

    // Clear the selected order
    selectedOrder = null;

    // Reset the form fields
    editOrderForm.reset();

});

// Listen for clicks on the Cancel button
cancelEditOrderButton.addEventListener("click", function() {

    // Close the Edit Order modal
    editOrderModal.classList.remove("show");

    // Clear the selected order
    selectedOrder = null;

    // Reset the form fields
    editOrderForm.reset();

});