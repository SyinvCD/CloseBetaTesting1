document.addEventListener('DOMContentLoaded', function () {
    // Cek apakah kita berada di halaman katalog sebelum menjalankan skrip
    if (!document.getElementById('main-page')) {
        return;
    }

    // =======================
    //       DATA PRODUK
    // =======================
    // PERHATIKAN: Saya menambahkan properti baru "downloadUrl" untuk setiap produk.
    // Ganti link placeholder "#" dengan link download Google Drive Anda.
    const allProducts = [
        {
            id: 'keperluan-desain',
            name: 'Keperluan desain',
            category: 'Software',
            price: '1.550.000',
            imageUrl: 'https://imgs.search.brave.com/Wi2SqiT02Nz_I0McqmAZZeuAcP0WRdkcV4Eq9Wqj-Rs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Y2djaGFubmVsLmNv/bS93cC1jb250ZW50/L3VwbG9hZHMvMjAy/MS8wOS8yMTA5MDhf/TmV3QXV0b2Rlc2tM/b2dvQnJhbmRTeXN0/ZW0uanBn',
            downloadUrl: 'https://drive.google.com/drive/folders/1EzyW0m76I6Kfha9wlrRgU1Ix3ZTuFzwv?usp=drive_link', // <-- GANTI DENGAN LINK GOOGLE DRIVE ANDA
            description: 'Software ini berguna untuk membuat desain baik desain denah rangka maupun lainya dan membuat objek 3D dari gambar denah tersebut'
        },
        {
            id: 'template-autocad',
            name: 'Rencana template AutoCAD',
            category: 'Software',
            price: '899.000',
            imageUrl: 'https://imgs.search.brave.com/5C8yVwfhcr2kxk76zuOW8NPtaxot916sE3U_444wb1M/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTMw/MDI5NjQ5NC92ZWN0/b3IvY29taW5nLXNv/b24tdGV4dC1vbi1h/YnN0cmFjdC1nZW9t/ZXRyaWMtYmFja2dy/b3VuZC5qcGc_cz02/MTJ4NjEyJnc9MCZr/PTIwJmM9LXRZa0JC/a29yU2pLTm4tTUVT/bFdFOHlGNU5xRmMy/dThTanlBT25tZXVo/ND0',
            downloadUrl: 'https://drive.google.com/drive/folders/1FE0lsZ1KkGZOeFnYfiHq6JohJMlj8McC?usp=drive_link', // <-- GANTI DENGAN LINK GOOGLE DRIVE ANDA
            description: 'Rencana template untuk AutoCAD yang memudahkan dalam pembuatan desain teknik.'
        },
        {
            id: 'template-canva',
            name: 'Rencana Template premium canva',
            category: 'Template',
            price: '1.100.000',
            imageUrl: 'Untitled.png',
            downloadUrl: 'https://drive.google.com/drive/folders/1FH6uQWuv-ujJT5HpiqW2aK2Fvr5r5uNW?usp=drive_link', // <-- GANTI DENGAN LINK GOOGLE DRIVE ANDA
            description: 'Template premium untuk Canva yang siap digunakan untuk berbagai keperluan desain grafis'
        }
    ];

    const sliderProducts = allProducts;

    // =======================
    //       ELEMEN DOM
    // =======================
    const mainPage = document.getElementById('main-page');
    const detailPage = document.getElementById('detail-page');
    const productListContainer = document.getElementById('product-list');
    const backButton = document.getElementById('back-button');
    const downloadButton = document.getElementById('download-button');
    const searchInput = document.getElementById('search-input');
    const carouselContainer = document.querySelector('#carousel .relative');

    // Variabel global untuk menyimpan URL download produk yang sedang dilihat
    let currentDownloadUrl = '';

    // =======================
    //   FUNGSI-FUNGSI UTAMA
    // =======================

    function renderProductList(productsToRender = allProducts) {
        productListContainer.innerHTML = '';
        if (productsToRender.length === 0) {
            productListContainer.innerHTML = `<p class="text-center text-gray-500">Produk tidak ditemukan.</p>`;
            return;
        }
        productsToRender.forEach(product => {
            const shortDescription = product.description.length > 80 ? product.description.substring(0, 80) + '...' : product.description;

            const productElement = document.createElement('div');
            productElement.className = 'product-link h-48 rounded-lg overflow-hidden shadow';
            productElement.dataset.productId = product.id;
            productElement.innerHTML = `
                <img src="${product.imageUrl}" alt="${product.name}" class="carousel-image w-full h-full object-cover">
                <div class="carousel-overlay">
                    <h3 class="text-xl font-bold">${product.name}</h3>
                    <p class="text-sm mt-2 px-4">${shortDescription}</p>
                    <button class="details-button mt-4 bg-white/90 text-black text-sm font-bold py-2 px-4 rounded-lg hover:bg-white transition-colors">
                        Lihat Detail
                    </button>
                </div>
            `;
            productListContainer.appendChild(productElement);
        });
    }

    function renderCarousel() {
        if (!carouselContainer) return;
        carouselContainer.innerHTML = '';
        let carouselItemsHTML = '';
        sliderProducts.forEach((product, index) => {
            const shortDescription = product.description.length > 80 ? product.description.substring(0, 80) + '...' : product.description;
            
            carouselItemsHTML += `
                <div class="carousel-item ${index !== 0 ? 'hidden' : ''}" data-product-id="${product.id}">
                    <img src="${product.imageUrl}" class="carousel-image" alt="${product.name}">
                    <div class="carousel-overlay">
                        <h3 class="text-xl font-bold">${product.name}</h3>
                        <p class="text-sm mt-2 px-4">${shortDescription}</p>
                        <button class="details-button mt-4 bg-white/90 text-black text-sm font-bold py-2 px-4 rounded-lg hover:bg-white transition-colors">
                            Lihat Detail
                        </button>
                    </div>
                </div>
            `;
        });

        const controlsHTML = `
            <div id="carousel-dots-container" class="absolute bottom-4 left-0 right-0 flex justify-center items-center space-x-2 z-10 transition-all duration-300">
                ${sliderProducts.map((_, index) => `<button data-slide-to="${index}" class="carousel-dot w-3 h-3 bg-white/50 rounded-full"></button>`).join('')}
            </div>
            <button id="prev-button" class="absolute top-1/2 left-2 transform -translate-y-1/2 bg-black/30 text-white rounded-full p-2 focus:outline-none hover:bg-black/50 transition-colors z-10"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg></button>
            <button id="next-button" class="absolute top-1/2 right-2 transform -translate-y-1/2 bg-black/30 text-white rounded-full p-2 focus:outline-none hover:bg-black/50 transition-colors z-10"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg></button>
        `;

        carouselContainer.innerHTML = carouselItemsHTML + controlsHTML;
    }

    function showProductListPage() {
        mainPage.classList.remove('hidden');
        detailPage.classList.add('hidden');
        startAutoPlay();
    }

    function showDetailPage(productId) {
        const product = allProducts.find(p => p.id === productId);
        if (!product) return;
        
        stopAutoPlay();

        document.getElementById('detail-image').src = product.imageUrl;
        document.getElementById('detail-name').textContent = product.name;
        document.getElementById('detail-category').textContent = product.category;
        document.getElementById('detail-price').textContent = `Rp ${product.price}`;
        document.getElementById('detail-description').textContent = product.description;
        
        // Simpan URL download saat halaman detail ditampilkan
        currentDownloadUrl = product.downloadUrl;

        mainPage.classList.add('hidden');
        detailPage.classList.remove('hidden');
        window.scrollTo(0, 0);
    }

    // FUNGSI DOWNLOAD BARU: Langsung membuka link di tab baru
    function handleDownload() {
        if (currentDownloadUrl && currentDownloadUrl !== '#') {
            window.open(currentDownloadUrl, '_blank');
        } else {
            alert('Maaf, link download tidak tersedia.');
        }
    }

    function handleSearch() {
        const query = searchInput.value.trim().toLowerCase();
        if (query === "") {
            renderProductList(allProducts);
            return;
        }
        const filteredProducts = allProducts.filter(p => 
            p.name.toLowerCase().includes(query) || 
            p.category.toLowerCase().includes(query)
        );
        renderProductList(filteredProducts);
    }

    // =======================
    //     LOGIKA CAROUSEL
    // =======================
    let items, dots, prevButton, nextButton, dotsContainer;
    let currentIndex = 0;
    let intervalId = null;
    let touchStartX = 0;
    let touchEndX = 0;
    let totalItems = sliderProducts.length;

    function setupCarouselElements() {
        if (!carouselContainer) return;
        items = document.querySelectorAll('.carousel-item');
        dots = document.querySelectorAll('.carousel-dot');
        prevButton = document.getElementById('prev-button');
        nextButton = document.getElementById('next-button');
        dotsContainer = document.getElementById('carousel-dots-container');
        totalItems = items.length;
    }

    function showSlide(index) {
        if (totalItems === 0) return;
        const newIndex = (index + totalItems) % totalItems;
        items.forEach(item => item.classList.add('hidden'));
        items[newIndex].classList.remove('hidden');
        dots.forEach(dot => {
            dot.classList.remove('active', 'bg-gray-800');
            dot.classList.add('bg-white/50');
        });
        dots[newIndex].classList.add('active', 'bg-gray-800');
        dots[newIndex].classList.remove('bg-white/50');
        currentIndex = newIndex;
    }

    function nextSlide() { showSlide(currentIndex + 1); }
    function prevSlide() { showSlide(currentIndex - 1); }

    function startAutoPlay() {
        if (!carouselContainer || totalItems <= 1) return;
        const intervalTime = parseInt(carouselContainer.parentElement.dataset.interval, 10) || 3000;
        if (intervalId) clearInterval(intervalId);
        intervalId = setInterval(nextSlide, intervalTime);
    }

    function stopAutoPlay() { clearInterval(intervalId); }

    function addCarouselListeners() {
        if (!carouselContainer || totalItems <= 1) {
            if(prevButton) prevButton.style.display = 'none';
            if(nextButton) nextButton.style.display = 'none';
            if(dotsContainer) dotsContainer.style.display = 'none';
            return;
        }

        prevButton.addEventListener('click', (e) => { e.stopPropagation(); prevSlide(); stopAutoPlay(); startAutoPlay(); });
        nextButton.addEventListener('click', (e) => { e.stopPropagation(); nextSlide(); stopAutoPlay(); startAutoPlay(); });
        
        dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                e.stopPropagation();
                
                dotsContainer.classList.add('opacity-0', 'scale-90');
                
                const slideIndex = parseInt(dot.dataset.slideTo, 10);
                showSlide(slideIndex);
                stopAutoPlay();
                startAutoPlay();

                setTimeout(() => {
                    dotsContainer.classList.remove('opacity-0', 'scale-90');
                }, 400);
            });
        });

        items.forEach(item => {
            const image = item.querySelector('.carousel-image');
            const overlay = item.querySelector('.carousel-overlay');

            item.addEventListener('mouseenter', () => {
                stopAutoPlay();
                image.classList.add('blurred');
                overlay.classList.add('visible');
            });

            item.addEventListener('mouseleave', () => {
                image.classList.remove('blurred');
                overlay.classList.remove('visible');
                startAutoPlay();
            });

            item.addEventListener('click', (event) => {
                if (event.target.closest('.details-button')) {
                    const productId = item.dataset.productId;
                    showDetailPage(productId);
                }
            });
        });

        carouselContainer.addEventListener('touchstart', e => { 
            if(e.target.closest('.details-button')) return;
            touchStartX = e.changedTouches[0].screenX; 
            stopAutoPlay(); 
        });
        carouselContainer.addEventListener('touchend', e => { 
            if(e.target.closest('.details-button')) return;
            touchEndX = e.changedTouches[0].screenX; 
            handleSwipe();
        });
    }

    function handleSwipe() {
        if (totalItems <= 1) return;
        if (touchEndX < touchStartX - 50) nextSlide();
        if (touchEndX > touchStartX + 50) prevSlide();
    }

    // =======================
    //   EVENT LISTENERS UMUM
    // =======================
    function addGeneralListeners() {
        backButton.addEventListener('click', showProductListPage);
        // Mengubah event listener tombol download
        downloadButton.addEventListener('click', handleDownload);
        searchInput.addEventListener('input', handleSearch);
        searchInput.addEventListener('focus', () => {
            if (searchInput.value === 'Pencarian tidak ditemukan') {
                searchInput.value = '';
            }
        });

        productListContainer.addEventListener('mouseover', (event) => {
            const link = event.target.closest('.product-link');
            if (!link) return;
            const image = link.querySelector('.carousel-image');
            const overlay = link.querySelector('.carousel-overlay');
            if (image) image.classList.add('blurred');
            if (overlay) overlay.classList.add('visible');
        });

        productListContainer.addEventListener('mouseout', (event) => {
            const link = event.target.closest('.product-link');
            if (!link) return;
            const image = link.querySelector('.carousel-image');
            const overlay = link.querySelector('.carousel-overlay');
            if (image) image.classList.remove('blurred');
            if (overlay) overlay.classList.remove('visible');
        });
        
        productListContainer.addEventListener('click', function(event) {
            const detailsButton = event.target.closest('.details-button');
            if (detailsButton) {
                const link = detailsButton.closest('.product-link');
                if (link) {
                    event.preventDefault();
                    const productId = link.dataset.productId;
                    showDetailPage(productId);
                }
            }
        });
    }

    // =======================
    //       INISIALISASI
    // =======================
    function init() {
        renderCarousel();
        setupCarouselElements();
        addCarouselListeners();
        addGeneralListeners();
        
        const urlParams = new URLSearchParams(window.location.search);
        const searchQuery = urlParams.get('search');
        
        if (searchQuery) {
            searchInput.value = decodeURIComponent(searchQuery);
            handleSearch();
        } else {
            renderProductList();
        }

        startAutoPlay();
    }

    init();
});
