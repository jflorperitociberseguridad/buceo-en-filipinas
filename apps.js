// Blue Horizon Diving - Main JavaScript File

// DOM Elements
const popup = document.getElementById('subscriptionPopup');
const closePopup = document.getElementById('closePopup');
const popupForm = document.getElementById('popupForm');
const clientForm = document.getElementById('clientForm');
const navLinks = document.querySelectorAll('nav a');

// Show subscription popup after 5 seconds
function showSubscriptionPopup() {
    setTimeout(() => {
        if (popup) {
            popup.classList.add('active');
        }
    }, 5000);
}

// Close popup functionality
function closeSubscriptionPopup() {
    if (closePopup && popup) {
        closePopup.addEventListener('click', () => {
            popup.classList.remove('active');
        });
    }
}

// Handle popup form submission
function handlePopupFormSubmission() {
    if (popupForm) {
        popupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = popupForm.querySelector('input[type="email"]').value;
            
            // Simple validation
            if (email && email.includes('@')) {
                alert('¡Gracias por suscribirte! Hemos enviado un correo de confirmación a tu bandeja de entrada.');
                popup.classList.remove('active');
                popupForm.reset();
                
                // In a real application, you would send this to your server
                console.log('Subscription email:', email);
            } else {
                alert('Por favor ingresa un correo electrónico válido.');
            }
        });
    }
}

// Handle client form submission in footer
function handleClientFormSubmission() {
    if (clientForm) {
        clientForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(clientForm);
            const name = formData.get('name') || formData.get('Nombre completo');
            const email = formData.get('email') || formData.get('Correo electrónico');
            
            // Simple validation
            if (name && email && email.includes('@')) {
                alert('¡Gracias por contactarnos! Nos pondremos en contacto contigo pronto.');
                clientForm.reset();
                
                // In a real application, you would send this to your server
                console.log('Client contact form submitted:', { name, email });
            } else {
                alert('Por favor completa todos los campos requeridos correctamente.');
            }
        });
    }
}

// Smooth scrolling for anchor links
function setupSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Mobile menu toggle functionality (if needed for smaller screens)
function setupMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('nav ul');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
    }
}

// Add active class to current page navigation link
function highlightCurrentPage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === 'index.html' && href === '')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    showSubscriptionPopup();
    closeSubscriptionPopup();
    handlePopupFormSubmission();
    handleClientFormSubmission();
    setupSmoothScrolling();
    setupMobileMenu();
    highlightCurrentPage();
    
    // Add active class styling if not present in CSS
    const style = document.createElement('style');
    style.textContent = `
        nav a.active {
            color: #26d0ce !important;
        }
        nav a.active::after {
            width: 100% !important;
        }
    `;
    document.head.appendChild(style);
});

// Handle form input focus/blur for better UX
document.addEventListener('DOMContentLoaded', () => {
    const formInputs = document.querySelectorAll('input, textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.style.borderColor = '#26d0ce';
            input.style.boxShadow = '0 0 0 2px rgba(38, 208, 206, 0.3)';
        });
        
        input.addEventListener('blur', () => {
            input.style.borderColor = '';
            input.style.boxShadow = '';
        });
    });
});

// Preload images for better performance
function preloadImages() {
    const images = [
        'https://images.unsplash.com/photo-1544551763-46a013bb70d5',
        'https://images.unsplash.com/photo-1519345182560-3f251647201b',
        'https://images.unsplash.com/photo-1551632436-cbf8dd707e24'
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = `${src}?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80`;
    });
}

// Initialize image preloading
document.addEventListener('DOMContentLoaded', preloadImages);

// Handle window resize for responsive adjustments
window.addEventListener('resize', () => {
    // Re-highlight current page on resize (in case of SPA navigation)
    highlightCurrentPage();
});

// Add keyboard accessibility
document.addEventListener('DOMContentLoaded', () => {
    // Close popup with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && popup && popup.classList.contains('active')) {
            popup.classList.remove('active');
        }
    });
    
    // Add focus styles for accessibility
    const focusableElements = document.querySelectorAll('a, button, input, textarea, select');
    focusableElements.forEach(el => {
        el.addEventListener('focus', () => {
            el.style.outline = '2px solid #26d0ce';
            el.style.outlineOffset = '2px';
        });
        
        el.addEventListener('blur', () => {
            el.style.outline = '';
        });
    });
});
