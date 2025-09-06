// JavaScript for Precision Bookkeeping Website

// Wait for DOM to load completely
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling to all links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Mobile navigation toggle functionality can be added here
    // This is just a placeholder for future implementation
    
    // Highlight active page in navigation
    const currentLocation = window.location.pathname;
    const navLinks = document.querySelectorAll('nav ul li a');
    
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        if(currentLocation.includes(linkPath) && linkPath !== 'index.html') {
            link.classList.add('active');
        } else if(currentLocation.endsWith('/') && linkPath === 'index.html') {
            link.classList.add('active');
        }
    });
    
    // Simple form validation for contact form
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', function(e) {
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            let isValid = true;
            
            if(!name.trim()) {
                isValid = false;
                showError('name', 'Please enter your name');
            } else {
                removeError('name');
            }
            
            if(!email.trim()) {
                isValid = false;
                showError('email', 'Please enter your email');
            } else if(!isValidEmail(email)) {
                isValid = false;
                showError('email', 'Please enter a valid email address');
            } else {
                removeError('email');
            }
            
            if(!message.trim()) {
                isValid = false;
                showError('message', 'Please enter your message');
            } else {
                removeError('message');
            }
            
            if(!isValid) {
                e.preventDefault();
            }
        });
    }
    
    function showError(fieldId, message) {
        const field = document.getElementById(fieldId);
        const errorElement = field.nextElementSibling;
        
        if(errorElement && errorElement.classList.contains('error-message')) {
            errorElement.textContent = message;
        } else {
            const error = document.createElement('span');
            error.classList.add('error-message');
            error.textContent = message;
            error.style.color = 'red';
            error.style.fontSize = '0.8rem';
            error.style.display = 'block';
            field.parentNode.insertBefore(error, field.nextSibling);
        }
        
        field.style.borderColor = 'red';
    }
    
    function removeError(fieldId) {
        const field = document.getElementById(fieldId);
        const errorElement = field.nextElementSibling;
        
        if(errorElement && errorElement.classList.contains('error-message')) {
            errorElement.remove();
        }
        
        field.style.borderColor = '';
    }
    
    function isValidEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }
});