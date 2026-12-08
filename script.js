// Contact form handling (basic client-side feedback)
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();

    formStatus.textContent = `Thanks, ${name}! Your message has been received.`;
    contactForm.reset();

    setTimeout(() => {
        formStatus.textContent = '';
    }, 4000);
});

// Auto-update footer year
document.getElementById('year').textContent = new Date().getFullYear();