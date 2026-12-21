// Shopping cart array
let cart = [];

// Add product to cart
function addToCart(name, price) {

    const product = {
        name: name,
        price: price
    };

    cart.push(product);

    updateCart();

}

// Update shopping cart
function updateCart() {

    const cartItems = document.getElementById("cart-items");

    const cartCount = document.getElementById("cart-count");

    const totalPrice = document.getElementById("total-price");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(product, index) {

        total = total + product.price;

        const item = document.createElement("div");

        item.className = "cart-item";

        item.innerHTML = `
            <span>${product.name} - ₹${product.price}</span>

            <button onclick="removeFromCart(${index})">
                Remove
            </button>
        `;

        cartItems.appendChild(item);

    });

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    }

    cartCount.textContent = cart.length;

    totalPrice.textContent = total;

}

// Remove product from cart
function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();

}

// Search products
const searchInput = document.getElementById("search");

searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase();

    const products = document.querySelectorAll(".product-card");

    products.forEach(function(product) {

        const productName = product.querySelector("h3")
            .textContent.toLowerCase();

        if (productName.includes(searchValue)) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

});