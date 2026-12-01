/* =========================================
   NEXORA TECH - PRODUCTS PAGE
========================================= */

// Select all Add to Cart buttons
const addToCartButtons = document.querySelectorAll(".add-cart-button");

// Select the product search input
const productsSearchInput = document.getElementById("productsSearchInput");

// Select the no products found message
const noProductsMessage = document.getElementById("noProductsMessage");

// Select all product cards
const productCards = document.querySelectorAll(".product-card");

// Select all product category buttons
const categoryButtons = document.querySelectorAll(".category-button");

// Store the currently selected category
let selectedCategory = "all";

// Shopping cart array
let cart = [];

// =================== Load the saved cart from Local Storage ==================

function loadCart() {

    // Get the saved cart
    const savedCart = localStorage.getItem("shopCart");

    // Restore the cart if saved products exist
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }

}

// =============== Save the cart to Local Storage ==================

function saveCart() {

    // Convert the cart array into a string and save it
    localStorage.setItem("shopCart", JSON.stringify(cart));

}

// ============= Listen for clicks on Add to Cart buttons ====================

addToCartButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get the latest cart from Local Storage
        cart = JSON.parse(localStorage.getItem("shopCart")) || [];

        // Get product details from the button
        const productName = button.dataset.name;
        const productPrice = Number(button.dataset.price);

        // Get the product image
        const productImage = button.closest(".product-card")
            .querySelector("img")
            .getAttribute("src");

        // Create a product object
        const product = {
             name: productName,
             price: productPrice,
             image: productImage
    };

         // Check whether the product already exists in the cart
        const existingProduct = cart.find(function(item) {

             return item.name === product.name;

    });

         // Check whether the product already exists
        if (existingProduct) {

         // Increase its quantity
             existingProduct.quantity++;

        } else {

         // Set the initial quantity to 1
             product.quantity = 1;

         // Add the new product to the cart
             cart.push(product);

        }

        // Save the updated cart
             saveCart();

    });

});

// Load the existing shopping cart when the page opens
loadCart();

// =================== SEARCH PRODUCTS ==================

function searchProducts() {

    // Get the text entered by the customer
    const searchText = productsSearchInput.value.toLowerCase().trim();

    // Count the products that match the search
       let matchingProducts = 0;

    // Loop through all product cards
    productCards.forEach(function(card) {

        // Get the product name
        const productName = card.querySelector("h3").textContent.toLowerCase();

        // Check whether the product name matches the search
        const matchesSearch = productName.includes(searchText);

        // Get the product category
        const productCategory = card.dataset.category;

        // Check whether the product matches the selected category
        const matchesCategory = selectedCategory === "all" ||
                        productCategory === selectedCategory;

        // Increase the count when a product matches
         if (matchesSearch && matchesCategory) {
                matchingProducts++;
    }

        // Show matching products and hide the others
        card.style.display = matchesSearch && matchesCategory ? "" : "none";


    });

    // Show the message if no products match the search
        if (matchingProducts === 0) {
           noProductsMessage.style.display = "block";
       } else {
        noProductsMessage.style.display = "none";
    }

}

// Search products as the customer types
productsSearchInput.addEventListener("input", searchProducts);

// Listen for clicks on category buttons
categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Get the selected category
        selectedCategory = button.dataset.category;

        // Remove the active class from all buttons
        categoryButtons.forEach(function(categoryButton) {
            categoryButton.classList.remove("active");
        });

        // Highlight the selected button
        button.classList.add("active");

        // Update the displayed products
        searchProducts();

    });

});