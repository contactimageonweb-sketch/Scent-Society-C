// Add to Cart functionality
const addToCartButtons = document.querySelectorAll('.btn-secondary');
addToCartButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const productName = this.closest('.collection-card').querySelector('h3').textContent;
        const productPrice = this.closest('.collection-card').querySelector('.price').textContent;
        
        // Show feedback
        const originalText = this.textContent;
        this.textContent = '✓ Added to Cart';
        
        setTimeout(() => {
            this.textContent = originalText;
        }, 2000);
        
        // Store in localStorage
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.push({name: productName, price: productPrice});
        localStorage.setItem('cart', JSON.stringify(cart));
    });
});

// Newsletter subscription
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input').value;
        
        // Show success
        const button = this.querySelector('button');
        button.textContent = '✓ Subscribed!';
        this.reset();
        
        // Store email
        let subscribers = JSON.parse(localStorage.getItem('subscribers')) || [];
        subscribers.push({email: email, date: new Date().toISOString()});
        localStorage.setItem('subscribers', JSON.stringify(subscribers));
    });
}

// Contact form
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        // Store message
        let messages = JSON.parse(localStorage.getItem('messages')) || [];
        messages.push({name, email, message, date: new Date().toISOString()});
        localStorage.setItem('messages', JSON.stringify(messages));
        
        // Show success
        const button = this.querySelector('button');
        button.textContent = '✓ Message Sent!';
        this.reset();
    });
}

console.log('Scent Society Collection website loaded!');