const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();

    formStatus.textContent = 'Thanks, ' + name + '. Your message has been received.';
    contactForm.reset();

    setTimeout(function () {
        formStatus.textContent = '';
    }, 4000);
});

document.getElementById('year').textContent = new Date().getFullYear();