/* script.js - Interactive features for Rosedilima */

let products = [];
let cart = [];

// Fetch Products from Backend
async function fetchProducts() {
    try {
        const response = await fetch('http://localhost:3000/api/products');
        products = await response.json();
        renderProducts();
    } catch (error) {
        console.error("Could not fetch products from backend:", error);
        // Fallback or error message in UI
    }
}

// DOM Elements
const productContainer = document.getElementById("product-container");
const cartDrawer = document.getElementById("cart-drawer");
const cartBtn = document.getElementById("cart-btn");
const closeCart = document.getElementById("close-cart");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const productModal = document.getElementById("product-modal");
const closeModal = document.getElementById("close-modal");

// Render Products
function renderProducts() {
    productContainer.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.img}" alt="${product.name}" onclick="openProductModal(${product.id})">
            <h3>${product.name}</h3>
            <p class="price">KSh ${product.price.toLocaleString()}</p>
            <button class="btn" style="padding: 0.8rem 1.5rem; font-size: 0.8rem;" onclick="addToCart(${product.id})">Add to Bag</button>
        </div>
    `).join("");
}

// Cart Interactions
function toggleCart() {
    cartDrawer.classList.toggle("open");
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);
    
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    toggleCart();
}

function updateCartUI() {
    // Update counter
    const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    cartCount.innerText = totalCount;
    
    // Render cart items
    if (cart.length === 0) {
        cartItems.innerHTML = "<p style='text-align:center; opacity:0.6;'>Your bag is empty.</p>";
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem; align-items: center;">
                <img src="${item.img}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 15px;">
                <div style="flex: 1;">
                    <h4 style="margin:0 0 0.4rem 0;">${item.name}</h4>
                    <span style="font-weight:700; color:var(--secondary);">KSh ${item.price.toLocaleString()} x ${item.quantity}</span>
                </div>
            </div>
        `).join("");
    }
    
    // Update Total
    const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    cartTotal.innerText = `KSh ${total.toLocaleString()}`;
}

// Modal Interaction
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    document.getElementById("modal-img").src = product.img;
    document.getElementById("modal-name").innerText = product.name;
    document.getElementById("modal-price").innerText = `KSh ${product.price.toLocaleString()}`;
    document.getElementById("modal-cat").innerText = product.category;
    document.getElementById("modal-desc").innerText = product.desc;
    
    productModal.classList.add("open");
}

function closeProductModal() {
    productModal.classList.remove("open");
}

// Event Listeners
cartBtn.addEventListener("click", toggleCart);
closeCart.addEventListener("click", toggleCart);
closeModal.addEventListener("click", closeProductModal);

// Close modal on click outside content
window.addEventListener("click", (e) => {
    if (e.target === productModal) closeProductModal();
    if (e.target === cartDrawer) toggleCart();
});

// Initialize
fetchProducts();
updateCartUI();
