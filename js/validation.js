(function () {
    'use strict';

    // Fetch the contact form
    const form = document.querySelector('#contactForm');
    const phoneInput = document.querySelector('#phone');

    form.addEventListener('submit', function (event) {
        // Simple 10-digit validation check for Mobile Number
        const phoneValue = phoneInput.value.trim();
        const phonePattern = /^[0-9]{10}$/;

        if (!form.checkValidity() || !phonePattern.test(phoneValue)) {
            event.preventDefault();
            event.stopPropagation();
            
            // Custom invalid feedback display for phone input 
            if (!phonePattern.test(phoneValue)) {
                phoneInput.classList.add('is-invalid');
                phoneInput.nextElementSibling.innerText = "Please enter a valid 10-digit mobile number.";
            }
        } else {
            // Prevent real submission for demonstration
            event.preventDefault();
            // Show success message
            const successAlert = document.getElementById('successAlert');
            successAlert.classList.remove('d-none');
        }

        form.classList.add('was-validated');
    }, false);

    // Initial listener for real-time mobile validation
    phoneInput.addEventListener('input', function() {
        const phonePattern = /^[0-9]{10}$/;
        if (phonePattern.test(phoneInput.value.trim())) {
            phoneInput.classList.remove('is-invalid');
        }
    });

})();
