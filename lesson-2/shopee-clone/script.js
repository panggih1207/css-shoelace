// script.js for Shopee Clone

document.addEventListener('DOMContentLoaded', () => {
    console.log('Shopee Clone Loaded!');

    // --- Search Bar Interaction ---
    const searchButton = document.querySelector('.search-bar button');
    if (searchButton) {
        searchButton.addEventListener('click', () => {
            const searchInput = document.querySelector('.search-bar input');
            const query = searchInput.value;
            if (query) {
                alert(`Anda mencari: "${query}"\n(Fitur pencarian belum diimplementasikan)`);
            } else {
                alert('Silakan masukkan kata kunci pencarian.');
            }
        });
    }

    // --- Category Interaction ---
    const categoryItems = document.querySelectorAll('.category-item');
    categoryItems.forEach(item => {
        item.style.cursor = 'pointer'; // Make it look clickable
        item.addEventListener('click', () => {
            const categoryName = item.querySelector('p').textContent;
            alert(`Anda mengklik kategori: ${categoryName}`);
        });
    });

    // --- Product Card Interaction ---
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.style.cursor = 'pointer'; // Make it look clickable
        card.addEventListener('click', () => {
            const productName = card.querySelector('.product-name').textContent;
            alert(`Anda melihat produk: ${productName}`);
        });
    });
    
    // --- Auth Buttons Interaction ---
    const loginButton = document.querySelector('.login');
    if (loginButton) {
        loginButton.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Fitur "Log In" belum diimplementasikan.');
        });
    }

    const signupButton = document.querySelector('.signup');
    if (signupButton) {
        signupButton.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Fitur "Daftar" belum diimplementasikan.');
        });
    }
});
