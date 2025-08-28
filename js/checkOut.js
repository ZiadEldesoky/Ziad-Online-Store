document.addEventListener('DOMContentLoaded', () => {
    // Select all necessary elements
    const itemsContainer = document.querySelector('.items_in_cart.items_in_cart1');
    const totalElement = document.querySelector('.price_cart_total_check');
    const itemCountElement = document.querySelector('.items_count_cart_check');
    const placeOrderBtn = document.querySelector('.place_holder');

    // Select the form inputs
    const deliveryForm = document.querySelector('.deilverAccess form');
    const formInputs = deliveryForm.querySelectorAll('input');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');
    const nameInput = document.getElementById('name');

    // Load the cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // --- Validation and Helper Functions ---

    function validateEgyptianPhone(phone) {
        const cleanPhone = phone.replace(/\D/g, '');
        const egyptianMobileRegex = /^(01[0125]\d{8}|201[0125]\d{8}|(\+2|002)01[0125]\d{8})$/;
        const egyptianLandlineRegex = /^(0[23]\d{8}|20[23]\d{8}|(\+2|002)0[23]\d{8})$/;
        return egyptianMobileRegex.test(cleanPhone) || egyptianLandlineRegex.test(cleanPhone);
    }

    function validateInternationalPhone(phone) {
        const cleanPhone = phone.replace(/[^\d+]/g, '');
        const internationalRegex = /^(\+?\d{7,15})$/;
        return internationalRegex.test(cleanPhone);
    }

    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function validateName(name) {
        const nameRegex = /^[a-zA-Z\u0600-\u06FF\s\-']{2,}$/;
        return nameRegex.test(name.trim());
    }

    function createErrorElement(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = 'color: red; font-size: 12px; margin-top: 5px;';
        errorDiv.textContent = message;
        return errorDiv;
    }

    function removeError(input) {
        const existingError = input.parentElement.querySelector('.error-message');
        if (existingError) existingError.remove();
        input.style.borderColor = '';
    }

    function showError(input, message) {
        removeError(input);
        const errorDiv = createErrorElement(message);
        input.parentElement.appendChild(errorDiv);
        input.style.borderColor = 'red';
    }

    function validateField(input) {
        const value = input.value.trim();
        let isValid = true;
        removeError(input);

        if (value === '') {
            showError(input, 'This field is required');
            isValid = false;
        } else {
            switch (input.id) {
                case 'email':
                    if (!validateEmail(value)) {
                        showError(input, 'Please enter a valid email address');
                        isValid = false;
                    }
                    break;
                case 'name':
                    if (!validateName(value)) {
                        showError(input, 'Please enter a valid name (at least 2 characters)');
                        isValid = false;
                    }
                    break;
                case 'phone':
                    if (value.startsWith('01') || value.startsWith('02') || value.startsWith('+20') || value.startsWith('0020')) {
                        if (!validateEgyptianPhone(value)) {
                            showError(input, 'Please enter a valid Egyptian phone number');
                            isValid = false;
                        }
                    } else if (!validateInternationalPhone(value)) {
                        showError(input, 'Please enter a valid phone number');
                        isValid = false;
                    }
                    break;
                case 'address':
                    if (value.length < 10) {
                        showError(input, 'Please enter a complete address (at least 10 characters)');
                        isValid = false;
                    }
                    break;
            }
        }
        if (isValid) input.style.borderColor = 'green';
        return isValid;
    }

    // --- Core Functions for Checkout Page ---

    // Check all form fields and enable/disable the Place Order button
    function checkFormValidity() {
        let allFieldsValid = true;
        formInputs.forEach(input => {
            // Soft validation: only check if fields are filled
            if (input.value.trim() === '') allFieldsValid = false;
        });

        if (allFieldsValid && cart.length > 0) {
            placeOrderBtn.disabled = false;
            placeOrderBtn.style.opacity = '1';
            placeOrderBtn.style.cursor = 'pointer';
        } else {
            placeOrderBtn.disabled = true;
            placeOrderBtn.style.opacity = '0.5';
            placeOrderBtn.style.cursor = 'not-allowed';
        }
    }

    // Update the total price and item count in the summary
    // function updateSummary() {
    //     // Calculate total price
    //     const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    //     // Calculate total quantity (sum of all item quantities)
    //     const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

    //     if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
    //     if (itemCountElement) itemCountElement.textContent = `${totalQuantity} Item(s) in Cart`;
    // }

    function updateSummary() {
    if (!Array.isArray(cart)) return;

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity || 0), 0);
    const totalQuantity = cart.reduce((sum, item) => sum + (item.quantity || 0), 0);

    if (totalElement) {
        totalElement.textContent = `$${total.toFixed(2)}`;
        console.log("Total price updated in DOM:", totalElement.textContent);
    } else {
        console.warn("totalElement not found");
    }

    if (itemCountElement) {
        itemCountElement.textContent = `${totalQuantity} Item(s) in Cart`;
    }
}

    // ---------------
// Background check for cart changes
let previousCartData = JSON.stringify(cart);

setInterval(() => {
    const currentCartData = localStorage.getItem('cart');

    if (currentCartData && currentCartData !== previousCartData) {
        cart = JSON.parse(currentCartData);
        updateSummary();
        previousCartData = currentCartData;
    }
}, 10);




    // --------------

    // Render the items from the cart into the HTML
    function renderCheckoutItems() {
        if (cart.length === 0) {
            if (itemsContainer) itemsContainer.innerHTML = '<p>Your cart is empty.</p>';
        } else {
            if (itemsContainer) {
                itemsContainer.innerHTML = cart.map(item => `
                    <div class="item_cart" data-id="${item.id}">
                        <img src="${item.img}" alt="${item.name}" />
                        <div class="content">
                            <h4>${item.name}</h4>
                            <!-- Show total price for this item (price * quantity) -->
                            <p class="price_item">$${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                        <input type="number" class="checkout-quantity-input" value="${item.quantity}" min="1">
                    </div>
                `).join('');
            }
        }
    }

    // Add event listeners to the quantity input fields
    function addQuantityListeners() {
        const quantityInputs = document.querySelectorAll('.checkout-quantity-input');
        quantityInputs.forEach(input => {
            input.addEventListener('input', (event) => {
                const newQuantity = parseInt(event.target.value);
                if (isNaN(newQuantity) || newQuantity < 1) {
                    // If user enters invalid number, ignore
                    return;
                }
                const itemElement = event.target.closest('.item_cart');
                const itemId = parseInt(itemElement.dataset.id);
                const itemInCart = cart.find(item => item.id === itemId);
                if (itemInCart) {
                    // Update quantity in cart
                    itemInCart.quantity = newQuantity;
                    localStorage.setItem('cart', JSON.stringify(cart));

                    // ✅ Update the displayed price for this item
                    const priceElement = itemElement.querySelector('.price_item');
                    if (priceElement) {
                        priceElement.textContent = `$${(itemInCart.price * itemInCart.quantity).toFixed(2)}`;
                    }

                    // Update totals and button state
                    updateSummary();
                    checkFormValidity();
                }
            });
        });
    }

    // --- Event Listeners Setup ---

    // Real-time validation for form inputs
    formInputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('focus', () => removeError(input));
        input.addEventListener('input', () => {
            if (input.value.trim() !== '') validateField(input);
            checkFormValidity();
        });
    });

    // Place Order button functionality
    if (placeOrderBtn) {
        placeOrderBtn.addEventListener('click', (e) => {
            e.preventDefault();
            let isFormValid = true;
            formInputs.forEach(input => {
                if (!validateField(input)) isFormValid = false;
            });

            if (isFormValid && cart.length > 0) {
                const orderData = {
                    email: emailInput.value.trim(),
                    name: nameInput.value.trim(),
                    address: document.getElementById('address').value.trim(),
                    phone: phoneInput.value.trim(),
                    items: cart,
                    total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
                    orderDate: new Date().toISOString(),
                    orderId: 'ORD-' + Date.now()
                };
                localStorage.setItem('lastOrder', JSON.stringify(orderData));
                localStorage.removeItem('cart');
                window.location.href = 'order-confirmation.html';
            } else if (cart.length === 0) {
                alert('Your cart is empty. Please add items before placing an order.');
            } else {
                alert('Please fill out all required fields correctly.');
            }
        });
    }
    
    // --- Initial Page Load ---
    renderCheckoutItems(); // 1. Display the cart items
    addQuantityListeners(); // 2. Add listeners to the new quantity inputs
    updateSummary(); // 3. Calculate and display the initial total
    checkFormValidity(); // 4. Set the initial state of the order button
});