
const categories = {
    Dresses: [
        "Floral Dress", "Maxi Dress", "Party Dress",
        "Summer Dress", "Black Dress", "Casual Dress",
        "Silk Dress", "Cotton Dress", "Mini Dress",
        "Long Dress", "Printed Dress", "Office Dress",
        "Denim Dress", "Satin Dress", "Evening Dress",
        "Wrap Dress", "Pleated Dress", "Boho Dress",
        "Ruffle Dress", "A-Line Dress"
    ],

    Electronics: [
        "Headphones", "Smart Watch", "Bluetooth Speaker",
        "Wireless Mouse", "Keyboard", "Digital Camera",
        "Power Bank", "Laptop Stand", "USB Hub",
        "Gaming Headset", "Tablet", "Webcam",
        "LED Lamp", "Earbuds", "Projector",
        "Fitness Tracker", "Phone Tripod", "SSD Drive",
        "Charging Dock", "Smart Bulb"
    ],

    Accessories: [
        "Handbag", "Sunglasses", "Wallet", "Watch",
        "Necklace", "Earrings", "Bracelet", "Scarf",
        "Tote Bag", "Ring", "Hair Clips", "Belt",
        "Backpack", "Cap", "Crossbody Bag",
        "Pendant", "Travel Pouch", "Card Holder",
        "Shoulder Bag", "Fashion Hat"
    ],

    Others: [
        "Coffee Mug", "Water Bottle", "Wall Clock",
        "Notebook", "Desk Organizer", "Candle",
        "Blanket", "Lunch Box", "Plant Pot",
        "Yoga Mat", "Cushion", "Table Lamp",
        "Towel Set", "Storage Jar", "Photo Frame",
        "Travel Bag", "Kitchen Set", "Glass Tumbler",
        "Reading Light", "Decorative Vase"
    ]
};

// Individual real-photo URLs from Unsplash.
const imageIDs = {
    Dresses: [
        "1539008835657-9e8e9680c956",
        "1595777457583-95e059d581b8",
        "1566174053879-31528523f8ae",
        "1591047139829-d91aecb6caea",
        "1591369822096-ffd140ec948f",
        "1490481651871-ab68de25d43d",
        "1585487000160-6ebcfceb0d03",
        "1594633312681-425c7b97ccd1",
        "1551163943-3f6a855d1153",
        "1539109136881-3be0616acf4b",
        "1551488831-00ddcb6c6bd3",
        "1483985988355-763728e1935b",
        "1551232864-3f0890e580d9",
        "1509631179647-0177331693ae",
        "1515886657613-9f3515b0c78f",
        "1529139574466-a303027c1d8b",
        "1485230895905-ec40ba36b9bc",
        "1503342217505-b0a15ec3261c",
        "1496747611176-843222e1e57c",
        "1469334031218-e382a71b716b"
    ],

    Electronics: [
        "1505740420928-5e560c06d30e",
        "1523275335684-37898b6baf30",
        "1546868871-7041f2a55e12",
        "1527814050087-3793815479db",
        "1587829741301-dc798b83add3",
        "1516035069371-29a1b244cc32",
        "1609091839311-d5365f9ff1c5",
        "1496181133206-80ce9b88a853",
        "1625842268584-8f3296236761",
        "1599669454699-248893623440",
        "1544244015-0df4b3ffc6b0",
        "1587825140708-dfaf72ae4b04",
        "1507473885765-e6ed057f782c",
        "1572569511254-d8f925fe2cbb",
        "1478720568477-152d9b164e26",
        "1538805060514-97d9cc17730c",
        "1523206489230-c012c64b2b48",
        "1597872200969-2b65d56bd16b",
        "1572569511254-d8f925fe2cbb",
        "1507473885765-e6ed057f782c"
    ],

    Accessories: [
        "1584917865442-de89df76afd3",
        "1511499767150-a48a237f0083",
        "1627123424574-724758594e93",
        "1524805444758-089113d48a6d",
        "1611652022419-a9419f74343d",
        "1535632066927-ab7c9ab60908",
        "1611591437281-460bfbe1220a",
        "1601924994987-69e26d50dc26",
        "1553062407-98eeb64c6a62",
        "1605100804763-247f67b3557e",
        "1581235720704-06d3acfcb36f",
        "1624222247344-550fb8f1bb8f",
        "1553062407-98eeb64c6a62",
        "1521369909029-2afed882baee",
        "1548036328-c9fa89d128fa",
        "1611652022419-a9419f74343d",
        "1590874103328-eac38a683ce7",
        "1622560480605-d83c853bc5c3",
        "1584917865442-de89df76afd3",
        "1521369909029-2afed882baee"
    ],

    Others: [
        "1514228742587-6b1558fcca3d",
        "1602143407151-7111542de6e8",
        "1507643179773-3e975d7ac515",
        "1531346878377-a5be20888e57",
        "1497366754035-f200968a6e72",
        "1603006905003-be475563bc59",
        "1505693416388-ac5ce068fe85",
        "1606787366850-de6330128bfc",
        "1490312278390-ab64016e0aa9",
        "1544367567-0f2fcb009e0b",
        "1584100936595-c0654b55a2e2",
        "1507473885765-e6ed057f782c",
        "1600369671236-e74521d4b6ad",
        "1495546968767-f0573cca821e",
        "1513519245088-0e12902e5a38",
        "1553062407-98eeb64c6a62",
        "1556911220-bff31c812dba",
        "1602143407151-7111542de6e8",
        "1507473885765-e6ed057f782c",
        "1490312278390-ab64016e0aa9"
    ]
};

let products = [];
let cart = JSON.parse(localStorage.getItem("nishaCart") || "[]");
let selectedCategory = "All";

// Create 80 products.
let productID = 1;

for (const category in categories) {
    categories[category].forEach((name, index) => {
        const imageID = imageIDs[category][index];

        products.push({
            id: productID++,
            name: name,
            category: category,
            price: 499 + index * 100,
            image:
              `https://images.unsplash.com/photo-${imageID}` +
              `?auto=format&fit=crop&w=700&q=85`
        });
    });
}

// Display products.
function displayProducts() {
    const container =
        document.getElementById("productContainer");

    const keyword =
        document.getElementById("search").value.toLowerCase();

    let filtered = products.filter(product => {
        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(keyword) ||
            product.category.toLowerCase().includes(keyword);

        return matchesCategory && matchesSearch;
    });

    const sort = document.getElementById("sort").value;

    if (sort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    if (sort === "az") {
        filtered.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    document.getElementById("resultCount").textContent =
        `Showing ${filtered.length} of 80 products`;

    if (filtered.length === 0) {
        container.innerHTML =
            "<h3>No products found. Try another search.</h3>";
        return;
    }

    container.innerHTML = filtered.map(product => `
        <div class="product-card">

            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
                onerror="this.onerror=null;this.src='https://placehold.co/500x500/eee/555?text=Image+Unavailable'">

            <p class="category-name">
                ${product.category}
            </p>

            <h3>${product.name}</h3>

            <p class="price">
                ₹${product.price.toLocaleString("en-IN")}
            </p>

            <button onclick="addToCart(${product.id})">
                ADD TO CART +
            </button>

        </div>
    `).join("");
}

// Category filter.
function filterProducts(category) {
    selectedCategory = category;
    displayProducts();
}

// Search.
document.getElementById("search")
    .addEventListener("input", displayProducts);

// Sorting.
document.getElementById("sort")
    .addEventListener("change", displayProducts);

// Add to cart.
function addToCart(id) {
    const product = products.find(p => p.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    updateCart();

    alert(product.name + " added successfully!");
}

// Update cart.
function updateCart() {
    const cartItems = document.getElementById("cartItems");

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<div class="empty-cart">Your cart is empty 🛍</div>';
    } else {
        cartItems.innerHTML = cart.map(item => {
            total += item.price * item.quantity;
            count += item.quantity;

            return `
                <div class="cart-item">

                    <div>
                        <h4>${item.name}</h4>

                        <p>
                            ₹${item.price} × ${item.quantity}
                        </p>

                        <div class="quantity-controls">

                            <button onclick="changeQuantity(${item.id}, -1)">
                                −
                            </button>

                            <span>${item.quantity}</span>

                            <button onclick="changeQuantity(${item.id}, 1)">
                                +
                            </button>

                            <button
                                class="remove-btn"
                                onclick="removeItem(${item.id})">
                                Remove
                            </button>

                        </div>
                    </div>

                </div>
            `;
        }).join("");
    }

    document.getElementById("total").textContent =
        total.toLocaleString("en-IN");

    document.getElementById("cartCount").textContent = count;

    localStorage.setItem("nishaCart", JSON.stringify(cart));
}

// Change quantity.
function changeQuantity(id, amount) {
    const item = cart.find(p => p.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}

// Remove product.
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Open cart.
function openCart() {
    document.getElementById("cartPanel")
        .classList.add("open");

    document.getElementById("cartOverlay")
        .classList.add("show");
}

// Close cart.
function closeCart() {
    document.getElementById("cartPanel")
        .classList.remove("open");

    document.getElementById("cartOverlay")
        .classList.remove("show");
}

// Checkout demonstration.
function checkout() {
    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const name = prompt("Enter your name:");

    if (!name || !name.trim()) {
        return;
    }

    alert(
        "Thank you, " + name + "!\n\n" +
        "Your demo order has been placed.\n" +
        "Total amount: ₹" +
        total.toLocaleString("en-IN") +
        "\n\nWelcome to Nisha Store!"
    );

    cart = [];
    updateCart();
    closeCart();
}

// Initial loading.
displayProducts();
updateCart();
