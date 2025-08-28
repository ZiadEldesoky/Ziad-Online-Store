// ================ CORE SYSTEM VARIABLES ================
const category_btn_menu = document.querySelector(".category_btn");
const category_nav_list = document.querySelector(".category_nav_list");
const cart = document.querySelector(".cart");
const nav_menu = document.querySelector(".nav_links");
const open_menu = document.querySelector(".open_menu");
const close_menu = document.querySelector(".close_menu");
const checkCart = document.querySelector(".items_in_cart1");
const totalElement = document.querySelector('.price_cart_total_check');


var all_json_data;
const cart_items = document.getElementById("cart_items");
let products_cart = JSON.parse(localStorage.getItem("cart")) || [];

// ================ NAVIGATION AND MENU EVENTS ================
category_btn_menu.addEventListener("click", () => {
  category_nav_list.classList.toggle("active");
});

open_menu.addEventListener("click", () => {
  nav_menu.classList.add("active");
});

close_menu.addEventListener("click", () => {
  nav_menu.classList.remove("active");
});

// ================ CART FUNCTIONS ================
function openMenu() {
  cart.classList.add("active");
}

function closeCart() {
  cart.classList.remove("active");
}

window.addEventListener("load", () => {
  displatItem();
  getTotalPrice();
  getCount();
  updateAddButtons();
  // Initialize search system
  if (typeof ProductSearchFilter !== 'undefined') {
    window.productSearch = new ProductSearchFilter();
  }
  setupAutoComplete();
});

function updateAddButtons() {
  const addButtons = document.querySelectorAll(".btns_add_cart");
  
  addButtons.forEach((btn) => {
    const productId = btn.dataset.id;
    const productInCart = products_cart.find(product => product.id == productId);
    if (productInCart) {
      btn.classList.add("active"); 
      btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Item In Cart`;
    } else {
      btn.classList.remove("active");
      btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Add To Cart`;
    }
  });
}

// ================ ADD TO CART ================
function addToCart(id, btn) {
  products_cart.push({ ...all_json_data[id], quantity: 1 });
  console.log(products_cart);
  localStorage.setItem("cart", JSON.stringify(products_cart));
  btn.classList.add("active");
  btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Item In Cart`;
  displatItem();
  getTotalPrice();
  getCount();
}

// ================ DISPLAY CART ITEMS ================
function displatItem() {
  var item_c = "";
  if (products_cart.length === 0) {
    item_c = `<p class="empty-cart">Your cart is empty</p>`;
  } else {
    for (let i = 0; i < products_cart.length; i++) {
      item_c += `
          <div class="item_cart">
                  <img src="${products_cart[i].img}" alt="">
                  <div class="content">
                      <h4>${products_cart[i].name}</h4>
                      <p class="price_cart">$${products_cart[i].price}</p>
                      <div class="quantity_control" data-id="${products_cart[i].id}">
                          <button onclick="decreaseItem(${products_cart[i].id}, -1)" class="decrease_quantity">-</button>
                          <span class="quantity">${products_cart[i].quantity}</span>
                          <button onclick="increaseItem(${products_cart[i].id}, 1)" class="increase_quantity">+</button>
                      </div>
                  </div>
                  <button onclick="removeFromCart(${i})" class="delete_item">
                      <i class="fa-solid fa-trash-can"></i>
                  </button>
              </div>
      `;
    }
  }

  if (cart_items) {
    cart_items.innerHTML = item_c;
  }
  if (checkCart) {
    checkCart.innerHTML = item_c;
  }
}

function increaseItem(id, delta) {
  const item = products_cart.find((p) => p.id === id);
  if (item) {
    item.quantity += delta;
    localStorage.setItem("cart", JSON.stringify(products_cart));
    displatItem();
    getTotalPrice();
    getCount();
  }
}

function decreaseItem(id, delta) {
  console.log("clicked");
  const item = products_cart.find((p) => p.id === id);
  const index = products_cart.findIndex((p) => p.id === id);
  if (item && item.quantity > 1) {
    item.quantity += delta;
    localStorage.setItem("cart", JSON.stringify(products_cart));
    updateSummary();
    displatItem();
    getTotalPrice();
    getCount();
  } else if (item && item.quantity === 1) {
    removeFromCart(index);
  }
}

// Update the total price and item count in the summary
    function updateSummary() {
      console.log("Updating summary");
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
      console.log("Current cart:", cart);
        // Calculate total price
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
console.log("Total price calculated:", total);
        // Calculate total quantity (sum of all item quantities)
        const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
console.log("Total quantity calculated:", totalQuantity);
        if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
        if (itemCountElement) itemCountElement.textContent = `${totalQuantity} Item(s) in Cart`;
    }
// ================ REMOVE FROM CART ================
function removeFromCart(index) {
  const removedProduct = products_cart[index];
  products_cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(products_cart));
  
  const addButtons = document.querySelectorAll(".btns_add_cart");
  addButtons.forEach((btn) => {
    if (btn.dataset.id == removedProduct.id) {
      btn.classList.remove("active");
      btn.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> Add To Cart`;
    }
  });

  displatItem();
  getTotalPrice();
  getCount();
}

// ================ CALCULATE TOTAL AND COUNT ================
const price_cart_total = document.querySelector(".price_cart_total");
function getTotalPrice() {
  if (!products_cart || products_cart.length === 0) {
    if (price_cart_total) {
      price_cart_total.textContent = "$0.00";
    }
    return;
  }
  let total = 0;
  for (let i = 0; i < products_cart.length; i++) {
    total += products_cart[i].price * products_cart[i].quantity;
  }
  if (price_cart_total) {
    price_cart_total.textContent = `$${total.toFixed(2)}`;
  }
}

const count_item_header = document.querySelector(".count_item_header");
const Count_item_cart = document.querySelector(".Count_item_cart");
function getCount() {
  const count = products_cart.length;
  if (count_item_header) {
    count_item_header.textContent = count;
  }
  if (Count_item_cart) {
    Count_item_cart.textContent = count;
  }
}

// ================ SEARCH AND FILTER SYSTEM ================
class ProductSearchFilter {
  constructor() {
    this.searchInput = document.getElementById('search');
    this.categorySelect = document.getElementById('category');
    this.products = [];
    this.filteredProducts = [];
    this.originalProducts = [];
    
    this.init();
  }
  
  init() {
    this.loadProducts();
    this.setupEventListeners();
  }
  
  loadProducts() {
    // Collect all products from the page
    const productElements = document.querySelectorAll('.product, .product-card, .slider-item, .slide-item');
    
    productElements.forEach(element => {
      // Search for text in different elements
      const nameElement = element.querySelector('h3, .product-name, .item-name') || element.querySelector('h4, h2');
      const priceElement = element.querySelector('.price, .product-price, .item-price');
      const descElement = element.querySelector('p, .product-desc, .description');
      
      this.products.push({
        element: element,
        name: nameElement?.textContent.toLowerCase().trim() || '',
        category: element.dataset.category?.toLowerCase() || element.getAttribute('data-category')?.toLowerCase() || '',
        price: parseFloat(priceElement?.textContent.replace(/[^0-9.]/g, '') || 0),
        description: descElement?.textContent.toLowerCase().trim() || ''
      });
    });
    
    this.filteredProducts = [...this.products];
    this.originalProducts = [...this.products];
  }
  
  setupEventListeners() {
    // Real-time search
    if (this.searchInput) {
      this.searchInput.addEventListener('input', (e) => {
        this.handleSearch(e.target.value);
      });
    }
    
    // Category filtering
    if (this.categorySelect) {
      this.categorySelect.addEventListener('change', (e) => {
        this.handleCategoryFilter(e.target.value);
      });
    }
    
    // Prevent form submission
    const searchForm = document.querySelector('.search_box, .search-form, form[role="search"]');
    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (this.searchInput) {
          this.handleSearch(this.searchInput.value);
        }
      });
    }
  }
  
  handleSearch(searchTerm) {
    searchTerm = searchTerm.toLowerCase().trim();
    
    if (searchTerm === '') {
      this.showAllProducts();
      return;
    }
    
    // Filter products
    this.filteredProducts = this.originalProducts.filter(product => {
      return product.name.includes(searchTerm) || 
             product.description.includes(searchTerm) ||
             product.category.includes(searchTerm);
    });
    
    // Apply category filter if active
    if (this.categorySelect && this.categorySelect.value && this.categorySelect.value !== 'All Categories') {
      const categoryLower = this.categorySelect.value.toLowerCase();
      this.filteredProducts = this.filteredProducts.filter(product => 
        product.category === categoryLower
      );
    }
    
    this.updateProductDisplay();
    this.showSearchResults(searchTerm);
  }
  
  handleCategoryFilter(category) {
    if (!category || category === 'All Categories' || category === 'all') {
      this.filteredProducts = [...this.originalProducts];
    } else {
      const categoryLower = category.toLowerCase();
      this.filteredProducts = this.originalProducts.filter(product => 
        product.category === categoryLower
      );
    }
    
    // Apply search filter if exists
    if (this.searchInput && this.searchInput.value.trim()) {
      const searchTerm = this.searchInput.value.toLowerCase().trim();
      this.filteredProducts = this.filteredProducts.filter(product => {
        return product.name.includes(searchTerm) || 
               product.description.includes(searchTerm);
      });
    }
    
    this.updateProductDisplay();
  }
  
  updateProductDisplay() {
    // Hide all products
    this.originalProducts.forEach(product => {
      product.element.style.display = 'none';
      product.element.classList.remove('search-highlight', 'fade-in');
    });
    
    // Show filtered products
    if (this.filteredProducts.length > 0) {
      this.filteredProducts.forEach((product, index) => {
        setTimeout(() => {
          product.element.style.display = 'block';
          product.element.classList.add('fade-in');
          
          // Highlight search matches
          if (this.searchInput && this.searchInput.value.trim()) {
            product.element.classList.add('search-highlight');
          }
        }, index * 30);
      });
    }
    
    this.handleNoResults();
  }
  
  showSearchResults(searchTerm) {
    const resultsCount = this.filteredProducts.length;
    
    // Remove previous message
    const existingMessage = document.querySelector('.search-results-message');
    if (existingMessage) {
      existingMessage.remove();
    }
    
    if (searchTerm && resultsCount > 0) {
      const message = document.createElement('div');
      message.className = 'search-results-message';
      message.innerHTML = `
        <div class="search-results-info">
          <p>Found <strong>${resultsCount}</strong> results for "<em>${searchTerm}</em>"</p>
          <button onclick="productSearch.clearSearch()" class="clear-search-btn">
            <i class="fa-solid fa-times"></i> Clear Search
          </button>
        </div>
      `;
      
      // Find appropriate place to insert message
      const targetContainer = document.querySelector('.container, main, .products-container, .slider_products') || document.body;
      targetContainer.insertAdjacentElement('afterbegin', message);
    }
  }
  
  handleNoResults() {
    const existingMessage = document.querySelector('.no-results-message');
    if (existingMessage) existingMessage.remove();
    
    if (this.filteredProducts.length === 0) {
      const message = document.createElement('div');
      message.className = 'no-results-message';
      message.innerHTML = `
        <div class="no-results-content">
          <i class="fa-solid fa-search"></i>
          <h3>No Products Found</h3>
          <p>Try adjusting your search terms or filters</p>
          <button onclick="productSearch.clearSearch()" class="clear-search-btn">
            <i class="fa-solid fa-refresh"></i> Clear Filters
          </button>
        </div>
      `;
      
      const targetContainer = document.querySelector('.container, main, .products-container') || document.body;
      targetContainer.appendChild(message);
    }
  }
  
  showAllProducts() {
    this.filteredProducts = [...this.originalProducts];
    this.originalProducts.forEach(product => {
      product.element.style.display = 'block';
      product.element.classList.remove('search-highlight');
    });
    this.removeMessages();
  }
  
  removeMessages() {
    const messages = document.querySelectorAll('.no-results-message, .search-results-message');
    messages.forEach(msg => msg.remove());
  }
  
  clearSearch() {
    if (this.searchInput) {
      this.searchInput.value = '';
    }
    if (this.categorySelect) {
      this.categorySelect.value = 'All Categories';
    }
    this.showAllProducts();
  }
}

// ================ AUTO-COMPLETE ================
function setupAutoComplete() {
  const searchInput = document.getElementById('search');
  if (!searchInput) return;
  
  // Ensure no existing suggestions element
  let suggestions = searchInput.parentElement.querySelector('.search-suggestions');
  if (!suggestions) {
    suggestions = document.createElement('div');
    suggestions.className = 'search-suggestions';
    searchInput.parentElement.appendChild(suggestions);
  }
  
  let suggestionsList = [];
  let debounceTimer;
  
  searchInput.addEventListener('input', function(e) {
    const value = e.target.value.toLowerCase().trim();
    
    // Cancel previous timer
    clearTimeout(debounceTimer);
    
    if (value.length < 2) {
      suggestions.style.display = 'none';
      return;
    }
    
    // Delay search slightly for better performance
    debounceTimer = setTimeout(() => {
      // Collect product names
      const productNames = document.querySelectorAll('.product h3, .product-name, .item-name, .product h4');
      suggestionsList = [];
      
      productNames.forEach(nameElement => {
        const name = nameElement.textContent.toLowerCase().trim();
        const originalName = nameElement.textContent.trim();
        if (name.includes(value) && suggestionsList.length < 5) {
          if (!suggestionsList.find(item => item.toLowerCase() === name)) {
            suggestionsList.push(originalName);
          }
        }
      });
      
      // Display suggestions
      if (suggestionsList.length > 0) {
        suggestions.innerHTML = suggestionsList.map(item => 
          `<div class="suggestion-item" onclick="selectSuggestion('${item.replace(/'/g, "\\'")}')">
            <i class="fa-solid fa-search"></i> ${item}
          </div>`
        ).join('');
        suggestions.style.display = 'block';
      } else {
        suggestions.style.display = 'none';
      }
    }, 200);
  });
  
  // Hide suggestions on outside click
  document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !suggestions.contains(e.target)) {
      suggestions.style.display = 'none';
    }
  });
}

function selectSuggestion(value) {
  const searchInput = document.getElementById('search');
  if (searchInput) {
    searchInput.value = value;
    const suggestions = document.querySelector('.search-suggestions');
    if (suggestions) {
      suggestions.style.display = 'none';
    }
    if (window.productSearch) {
      productSearch.handleSearch(value);
    }
  }
}

// ================ SCROLL EFFECTS ================
let lastScrollTop = 0;
const bottomHeader = document.querySelector(".bottom-header");
const header = document.querySelector("header");

function handleScroll() {
  const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
  
  if (currentScroll > lastScrollTop && currentScroll > 100) {
    // Scrolling down
    if (bottomHeader) bottomHeader.classList.add("hide");
    if (header) header.classList.add("hide");
  } else {
    // Scrolling up
    if (bottomHeader) bottomHeader.classList.remove("hide");
    if (header) header.classList.remove("hide");
  }
  
  lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
}

// Apply scroll effect
window.addEventListener("scroll", handleScroll);

// ================ SYSTEM INITIALIZATION ================
document.addEventListener('DOMContentLoaded', function() {
  // Initialize search system
  setTimeout(() => {
    window.productSearch = new ProductSearchFilter();
  }, 500);
});