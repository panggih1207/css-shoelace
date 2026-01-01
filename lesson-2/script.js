document.addEventListener('DOMContentLoaded', () => {
    const productGrid = document.getElementById('product-grid');

    // Dummy product data
    const products = [
        {
            id: 1,
            name: 'Kaos Pria Distro Original Premium',
            image: 'https://via.placeholder.com/200x200/FF7F50/FFFFFF?text=Kaos+Pria',
            price: 'Rp 50.000',
            rating: '4.8 (1.2rb terjual)'
        },
        {
            id: 2,
            name: 'Celana Jeans Pria Slim Fit',
            image: 'https://via.placeholder.com/200x200/6495ED/FFFFFF?text=Celana+Jeans',
            price: 'Rp 120.000',
            rating: '4.7 (800 terjual)'
        },
        {
            id: 3,
            name: 'Headset Bluetooth Wireless',
            image: 'https://via.placeholder.com/200x200/9370DB/FFFFFF?text=Headset',
            price: 'Rp 75.000',
            rating: '4.9 (2.5rb terjual)'
        },
        {
            id: 4,
            name: 'Smartwatch Anti Air',
            image: 'https://via.placeholder.com/200x200/20B2AA/FFFFFF?text=Smartwatch',
            price: 'Rp 250.000',
            rating: '4.6 (500 terjual)'
        },
        {
            id: 5,
            name: 'Tas Ransel Laptop Stylish',
            image: 'https://via.placeholder.com/200x200/FFD700/FFFFFF?text=Tas+Ransel',
            price: 'Rp 90.000',
            rating: '4.8 (1.5rb terjual)'
        },
        {
            id: 6,
            name: 'Sepatu Sneakers Pria Casual',
            image: 'https://via.placeholder.com/200x200/FF6347/FFFFFF?text=Sneakers',
            price: 'Rp 180.000',
            rating: '4.7 (1.1rb terjual)'
        },
        {
            id: 7,
            name: 'Kemeja Flanel Pria Lengan Panjang',
            image: 'https://via.placeholder.com/200x200/8A2BE2/FFFFFF?text=Kemeja+Flanel',
            price: 'Rp 65.000',
            rating: '4.5 (900 terjual)'
        },
        {
            id: 8,
            name: 'Power Bank Fast Charging 10000mAh',
            image: 'https://via.placeholder.com/200x200/00CED1/FFFFFF?text=Power+Bank',
            price: 'Rp 110.000',
            rating: '4.9 (3.0rb terjual)'
        }
    ];

    function createProductCard(product) {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-card-info">
                <h3>${product.name}</h3>
                <div class="price">${product.price}</div>
                <div class="rating">${product.rating}</div>
            </div>
        `;
        return productCard;
    }

    products.forEach(product => {
        productGrid.appendChild(createProductCard(product));
    });
});
