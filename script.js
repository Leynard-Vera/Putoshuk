
// 1. Shop information
const shopName = "Putoshuk";
const currentYear = new Date().getFullYear();

// 2. Running total
let runningTotal = 0;

// 3. Display shop name
document.getElementById("shop-name").textContent = shopName;

// 4. Dynamic copyright
document.getElementById("copyright").textContent =
    `© ${currentYear} ${shopName}`;

// 5. Count the product cards
const products = document.querySelectorAll(".product-card");

runningTotal = products.length;

// Display the computed product count
document.getElementById("product-count").textContent = runningTotal;

// 6. Three labelled console messages
console.log("Shop Name:", shopName);
console.log("Current Year:", currentYear);
console.log("Total Products:", runningTotal);
