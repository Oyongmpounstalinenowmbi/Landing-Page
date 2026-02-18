const toggleButton = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const yearElement = document.getElementById('current-year');

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

if (toggleButton && navLinks) {
    toggleButton.addEventListener('click', () => {
        const isExpanded = toggleButton.getAttribute('aria-expanded') === 'true';
        toggleButton.setAttribute('aria-expanded', String(!isExpanded));
        navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            toggleButton.setAttribute('aria-expanded', 'false');
        });
    });
}
