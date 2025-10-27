// Sample dish data
const dishes = {
    tacos: [
        {
            id: 1,
            name: "Carnitas",
            price: 12.99,
            icon: "🌮",
            description: "Slow-cooked pork shoulder with fresh cilantro, onions, and a squeeze of lime."
        },
        {
            id: 2,
            name: "Jalapeño Taco",
            price: 12.99,
            icon: "🌮",
            description: "Jalapeño apart is the inclusion of finely sliced jalapeños, providing a spicy kick that elevates the flavor profile."
        },
        {
            id: 3,
            name: "Carne Asada",
            price: 13.99,
            icon: "🌮",
            description: "Marinated grilled beef with onions, cilantro, and our signature salsa."
        },
        {
            id: 4,
            name: "Al Pastor",
            price: 13.99,
            icon: "🌮",
            description: "Marinated pork with pineapple, topped with cilantro and onions."
        },
        {
            id: 5,
            name: "Fish Taco",
            price: 14.99,
            icon: "🌮",
            description: "Crispy beer-battered fish with cabbage, lime crema, and fresh pico de gallo."
        },
        {
            id: 6,
            name: "Chicken Taco",
            price: 11.99,
            icon: "🌮",
            description: "Grilled chicken with avocado, lettuce, and chipotle aioli."
        }
    ],
    ceviche: [
        {
            id: 7,
            name: "Classic Ceviche",
            price: 16.99,
            icon: "🍲",
            description: "Fresh raw fish cured in citrus juices with onions, cilantro, and jalapeños."
        },
        {
            id: 8,
            name: "Shrimp Ceviche",
            price: 18.99,
            icon: "🍲",
            description: "Fresh shrimp with tomatoes, cucumber, and our signature citrus marinade."
        },
        {
            id: 9,
            name: "Tuna Ceviche",
            price: 19.99,
            icon: "🍲",
            description: "Premium tuna with mango, avocado, and a hint of spice."
        }
    ],
    tamales: [
        {
            id: 10,
            name: "Pork Tamale",
            price: 8.99,
            icon: "🌽",
            description: "Traditional masa filled with seasoned pork, wrapped in corn husks."
        },
        {
            id: 11,
            name: "Chicken Tamale",
            price: 8.99,
            icon: "🌽",
            description: "Tender chicken in flavorful masa, steamed to perfection."
        },
        {
            id: 12,
            name: "Cheese & Jalapeño Tamale",
            price: 7.99,
            icon: "🌽",
            description: "Melted cheese with spicy jalapeños for a kick of flavor."
        }
    ],
    burritos: [
        {
            id: 13,
            name: "California Burrito",
            price: 15.99,
            icon: "🌯",
            description: "Carne asada with french fries, cheese, guacamole, and sour cream."
        },
        {
            id: 14,
            name: "Bean & Cheese Burrito",
            price: 9.99,
            icon: "🌯",
            description: "Refried beans and melted cheese wrapped in a warm flour tortilla."
        },
        {
            id: 15,
            name: "Shrimp Burrito",
            price: 16.99,
            icon: "🌯",
            description: "Grilled shrimp with rice, beans, and fresh vegetables."
        }
    ],
    quesadillas: [
        {
            id: 16,
            name: "Classic Quesadilla",
            price: 8.99,
            icon: "🧀",
            description: "Melted cheese between two golden tortillas."
        },
        {
            id: 17,
            name: "Chicken Quesadilla",
            price: 11.99,
            icon: "🧀",
            description: "Grilled chicken with cheese, peppers, and onions."
        },
        {
            id: 18,
            name: "Beef Quesadilla",
            price: 12.99,
            icon: "🧀",
            description: "Seasoned beef with cheese and your choice of toppings."
        }
    ]
};

let currentCategory = 'tacos';
let selectedSize = 'S';
let selectedDish = null;
let searchTerm = '';

// Convert USD-ish base prices to ETB and ensure minimum 300 ETB
function toETB(usd) {
    const rate = 30; // multiplier — adjust if you want a different conversion
    let etb = Math.round(usd * rate);
    if (etb < 300) etb = 300;
    return etb;
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    renderDishes(currentCategory);
    setupEventListeners();
});

// Render dishes based on category
function renderDishes(category) {
    const container = document.getElementById('dishesContainer');
    const categoryDishes = dishes[category] || [];
    
    container.innerHTML = '';
    
    categoryDishes.forEach(dish => {
        const dishCard = createDishCard(dish, category);
        container.appendChild(dishCard);
    });
}

// Create dish card element
function createDishCard(dish, category) {
    // category must be provided so modal can find the dish
    const cat = category || currentCategory;
    const card = document.createElement('div');
    card.className = 'dish-card';
    card.innerHTML = `
        <div class="dish-image">${dish.icon}</div>
        <div class="dish-info">
            <div class="dish-name">${dish.name}</div>
            <div class="dish-price">ETB ${toETB(dish.price)}</div>
            <button class="add-button" onclick="openModal(${dish.id}, '${cat}')">+</button>
        </div>
    `;
    return card;
}

function renderSearchResults(term) {
    const container = document.getElementById('dishesContainer');
    const q = term.trim().toLowerCase();
    container.innerHTML = '';

    if (!q) {
        renderDishes(currentCategory);
        return;
    }

    const results = [];
    Object.keys(dishes).forEach(category => {
        dishes[category].forEach(d => {
            const hay = `${d.name} ${d.description}`.toLowerCase();
            if (hay.includes(q)) results.push({ dish: d, category });
        });
    });

    if (results.length === 0) {
        container.innerHTML = `<p style="padding:20px;color:var(--text-gray)">No results for "${term}"</p>`;
        return;
    }

    results.forEach(r => {
        const card = createDishCard(r.dish, r.category);
        // add a small category label
        const label = document.createElement('div');
        label.style.fontSize = '12px';
        label.style.color = 'var(--text-gray)';
        label.style.padding = '8px 15px 0 15px';
        label.textContent = r.category.charAt(0).toUpperCase() + r.category.slice(1);
        container.appendChild(label);
        container.appendChild(card);
    });
}

// Set up event listeners
function setupEventListeners() {
    // Category selection
    const categoryItems = document.querySelectorAll('.category-item');
    categoryItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all items
            categoryItems.forEach(i => i.classList.remove('active'));
            // Add active class to clicked item
            item.classList.add('active');
            
            const category = item.dataset.category;
            currentCategory = category;
            // Clear search when switching categories
            const searchInput = document.getElementById('searchInput');
            if (searchInput) searchInput.value = '';
            searchTerm = '';
            renderDishes(category);
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    // Size selection
    const sizeButtons = document.querySelectorAll('.size-btn');
    sizeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            sizeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedSize = btn.dataset.size;
        });
    });

    // Close modal when clicking outside
    const modal = document.getElementById('dishModal');
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Search input
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            searchTerm = e.target.value;
            if (searchTerm.trim()) {
                renderSearchResults(searchTerm);
            } else {
                renderDishes(currentCategory);
            }
        });
        // Optional: pressing Enter focuses results (no-op here) or could submit
        const searchBtn = document.getElementById('searchBtn');
        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                const t = searchInput.value.trim();
                if (t) renderSearchResults(t);
                else renderDishes(currentCategory);
            });
        }
    }
}

// Open modal with dish details
function openModal(dishId, category) {
    const categoryDishes = dishes[category];
    const dish = categoryDishes.find(d => d.id === dishId);
    
    if (!dish) return;
    
    selectedDish = dish;
    
    const modal = document.getElementById('dishModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalPriceValue = document.getElementById('modalPriceValue');
    
    modalImage.textContent = dish.icon;
    modalTitle.textContent = dish.name;
    modalDescription.textContent = dish.description;
    modalPriceValue.textContent = dish.price.toFixed(2);
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    const modal = document.getElementById('dishModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Add keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Bottom navigation active state
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
    });
});

// Make functions global for inline onclick
window.openModal = openModal;
