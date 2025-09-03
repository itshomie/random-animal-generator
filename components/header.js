function loadHeader() {
    const headerHTML = `
        <header>
            <div class="header-content">
                <a href="/" class="logo">
                    <img src="/logo.svg" alt="Random Animal Generator" style="height: 40px; width: 40px; vertical-align: middle; margin-right: 10px;">
                    <span>Animal Generator</span>
                </a>
                <nav>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/pages/blog/">Blog</a></li>
                        <li><a href="/pages/privacy.html">Privacy</a></li>
                        <li><a href="/pages/terms.html">Terms</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    `;
    
    const headerPlaceholder = document.getElementById('header-placeholder');
    if (headerPlaceholder) {
        headerPlaceholder.innerHTML = headerHTML;
    }
}

function setActiveNavItem() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (currentPath === href || (currentPath === '/' && href === '/')) {
            link.style.color = 'var(--primary-color)';
            link.style.fontWeight = 'bold';
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    loadHeader();
    setTimeout(setActiveNavItem, 100);
});