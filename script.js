
// ==========================================
// 1. SHOP INFORMATION (PREVIOUS ACTIVITY)
// ==========================================

const shopName = "Putoshuk";
const currentYear = new Date().getFullYear();

let runningTotal = 0;

// Display shop name
document.getElementById("shop-name").textContent = shopName;

// Dynamic copyright
document.getElementById("copyright").textContent =
    `© ${currentYear} ${shopName}`;

// Count products
const products = document.querySelectorAll(".product-card");

runningTotal = products.length;

document.getElementById("product-count").textContent = runningTotal;


// ==========================================
// 2. STOCK STATUS (NEW ACTIVITY)
// ==========================================

const stockCount = 8;

let stockMessage;

if (stockCount > 10) {
    stockMessage = "In stock";
} else if (stockCount > 0) {
    stockMessage = "Only a few left";
} else if (stockCount === 0) {
    stockMessage = "Sold out";
} else {
    stockMessage = "Invalid stock count";
}

document.getElementById("stock-status").textContent = stockMessage;


// ==========================================
// 3. FREE DELIVERY CHECK (NEW ACTIVITY)
// ==========================================

const orderTotal = 600;
const isMember = true;

// Both conditions must be true
const qualifiesForFreeDelivery = orderTotal >= 500 && isMember === true;

// Ternary operator determines delivery fee
const deliveryFee = qualifiesForFreeDelivery ? 0 : 150;

// Calculate final total
const finalTotal = orderTotal + deliveryFee;

document.getElementById("delivery-fee").textContent =
    `₱${deliveryFee}`;

document.getElementById("final-total").textContent =
    `₱${finalTotal.toFixed(2)}`;


// ==========================================
// 4. SHOP OPEN OR CLOSED (NEW ACTIVITY)
// ==========================================

const isShopOpen = true;

const shopStatus = isShopOpen ? "Open today" : "Closed today";

document.getElementById("shop-status").textContent = shopStatus;


// ==========================================
// 5. CONSOLE MESSAGES
// ==========================================

// Previous activity's three labelled messages
console.log("Shop Name:", shopName);
console.log("Current Year:", currentYear);
console.log("Total Products:", runningTotal);

// New activity's additional messages
console.log("Stock Count:", stockCount);
console.log("Stock Status:", stockMessage);
console.log("Order Total:", orderTotal);
console.log("Delivery Fee:", deliveryFee);
console.log("Final Total:", finalTotal);
console.log("Shop Status:", shopStatus);
