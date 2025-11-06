// Function to validate the registration form
function validateForm() {
    // Get form elements
    const name = document.getElementById('name').value;
    const password = document.getElementById('password').value;
    const email = document.getElementById('email').value;
    const mobile = document.getElementById('mobile').value;

    // Validation 1: Name (alphabets only, length >= 6)
    const nameRegex = /^[a-zA-Z\s]+$/;
    if (!nameRegex.test(name) || name.length < 6) {
        alert('Name must contain only alphabets and be at least 6 characters long.');
        return false;
    }

    // Validation 2: Password (length >= 6)
    if (password.length < 6) {
        alert('Password must be at least 6 characters long.');
        return false;
    }

    // Validation 3: Email (standard pattern)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address (e.g., name@domain.com).');
        return false;
    }

    // Validation 4: Phone Number (exactly 10 digits)
    const mobileRegex = /^\d{10}$/;
    if (!mobileRegex.test(mobile)) {
        alert('Phone number must contain exactly 10 digits.');
        return false;
    }

    // If all validations pass
    alert('Registration successful!');
    return true;
}

// Additional JS for interactivity (e.g., for catalogue buttons, if needed)
document.addEventListener('DOMContentLoaded', function() {
    // Example: Add event listeners to "Add to cart" buttons in catalogue.html
    const addToCartButtons = document.querySelectorAll('input[value="Add to cart"]');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('Item added to cart!');
        });
    });
});