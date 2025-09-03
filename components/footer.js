function loadFooter() {
    const footerHTML = `
        <footer>
            <div class="footer-content">
                <div class="footer-section">
                    <h3>About Random Animal Generator</h3>
                    <p>
                        Random Animal Generator is your go-to source for discovering amazing animals from around the world. 
                        We believe in spreading joy through adorable animal pictures. Our tool is completely free and designed
                        to bring smiles to people of all ages.
                    </p>
                </div>
                
                <div class="footer-section">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/pages/blog/">Blog</a></li>
                        <li><a href="/pages/privacy.html">Privacy Policy</a></li>
                        <li><a href="/pages/terms.html">Terms of Service</a></li>
                    </ul>
                </div>
                
                <div class="footer-section">
                    <h3>Contact Us</h3>
                    <p>Have questions or feedback? We'd love to hear from you!</p>
                    <p style="margin-top: 15px;">
                        <strong>Email:</strong><br>
                        <a href="mailto:support@randomanimal-generator.com" style="color: #4CAF50;">
                            support@randomanimal-generator.com
                        </a>
                    </p>
                </div>
                
                <div class="footer-section">
                    <h3>Our Mission</h3>
                    <p>
                        To provide a simple, fun, and educational tool that brings the wonder of the animal kingdom 
                        to everyone's fingertips. Every click is a new adventure!
                    </p>
                </div>
            </div>
            
            <div class="footer-bottom">
                <p>© 2024 Random Animal Generator. All rights reserved. | 
                <a href="https://randomanimal-generator.com" style="color: #999;">randomanimal-generator.com</a></p>
            </div>
        </footer>
    `;
    
    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = footerHTML;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    loadFooter();
});