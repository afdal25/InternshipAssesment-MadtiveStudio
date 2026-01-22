async function ambilProduk() {
    try {
        const loadingFashion = document.getElementById('loading-fashion');
        if(loadingFashion) loadingFashion.classList.remove('hidden');

        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) {
            throw new Error('Gagal mengambil data produk');
        }

        const products = await response.json();

        // produk berdasarkan kategori
        allFashion = products.filter(p => p.category === "men's clothing" || p.category === "women's clothing");
        allJewelery = products.filter(p => p.category === 'jewelery');
        allElectronics = products.filter(p => p.category === 'electronics');

        // tampilkan 5 produk
        renderProduk('products-fashion', allFashion.slice(0, 5));
        renderProduk('products-jewelery', allJewelery.slice(0, 5));
        renderProduk('products-electronics', allElectronics.slice(0, 5));

        if(loadingFashion) loadingFashion.classList.add('hidden');

    } catch (error) {
        console.error('Error saat mengambil produk:', error);
    }
}

// Render Produk ke Grid
function renderProduk(elementId, products) {
    const grid = document.getElementById(elementId);
    if (!grid) return;
    
    grid.innerHTML = '';
    grid.classList.remove('hidden');

    products.forEach(product => {
        grid.appendChild(buatKartuProduk(product));
    })
}

// tombol lihat semua
document.getElementById('btn-see-fashion').addEventListener('click', function(e) {
    e.preventDefault();
    renderProduk('products-fashion', allFashion);
    this.style.display = 'none';
});

document.getElementById('btn-see-jewelery').addEventListener('click', function(e) {
    e.preventDefault();
    renderProduk('products-jewelery', allJewelery);
    this.style.display = 'none';
});

document.getElementById('btn-see-electronics').addEventListener('click', function(e) {
    e.preventDefault();
    renderProduk('products-electronics', allElectronics);
    this.style.display = 'none';
});


// card prodct
function buatKartuProduk(product) {
    const card = document.createElement('div');
    card.className = 'product-card';

    const discounts = [0, 10, 20, 50];
    const discountPercent = discounts[Math.floor(Math.random() * discounts.length)];
    
    const originalPrice = product.price * 15000;
    let finalPrice = originalPrice;
    let priceHtml = '';
    let badgeHtml = '';

    if (discountPercent > 0) {
        finalPrice = originalPrice - (originalPrice * (discountPercent / 100));
        
        priceHtml = `
            <div class="flex items-center flex-wrap">
                <span class="original-price">${formatRupiah(originalPrice)}</span>
                <span class="text-red-500 font-bold text-xs">-${discountPercent}%</span>
            </div>
            <div class="product-price text-red-600">${formatRupiah(finalPrice)}</div>
        `;
        
        badgeHtml = `<span class="product-badge">Diskon ${discountPercent}%</span>`;
    } else {
        priceHtml = `<div class="product-price">${formatRupiah(originalPrice)}</div>`;
    }

    const rating = product.rating.rate.toFixed(1);
    const produkTerjual = product.rating.count;

    const starIcon = "/src/img/icons/star.png";
    const locationIcon = "/src/img/icons/crown.png";

    card.innerHTML = `
    <div class="relative">
        ${badgeHtml}
        <img src="${product.image}" alt="${product.title}" class="product-image">
    </div>
    <div class="product-info">
        <div class="product-title" title="${product.title}">${product.title}</div>
        
        ${priceHtml}
        
        <div class="product-rating">
            <img src="${starIcon}" alt="star" class="w-3 h-3">
            <span>${rating}</span>
            <span>•</span>
            <span>${produkTerjual}+ Terjual</span>
        </div>
        <div class="product-location">
            <img src="${locationIcon}" alt="loc" class="w-3 h-3 opacity-60">
            <span>Jakarta Utara</span>
        </div>
    </div>
    `;

    return card;
}

// format harga ke rupiah
function formatRupiah(angka) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(angka);
}

document.addEventListener('DOMContentLoaded', ambilProduk);