const toggleSpinner = (isLoading) => {
    const spinner = document.getElementById('loading-spinner');
    if (isLoading) {
        spinner.classList.remove('display-none');
    } else {
        spinner.classList.add('display-none');
    }
};

const loadPhones = async (searchText = 'iphone') => {
    toggleSpinner(true);
    try {
        const url = `https://openapi.programming-hero.com/api/phones?search=${searchText}`;
        const res = await fetch(url);
        const data = await res.json();
        
        displayPhones(data.data);
    } catch (error) {
        console.error("API Fetch Error:", error);
        const productsContainer = document.getElementById('products-container');
        productsContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #ef4444; font-weight: 600;">Failed to fetch data. Please try again later.</p>`;
    } finally {
        toggleSpinner(false);
    }
};

const displayPhones = (phones) => {
    const productsContainer = document.getElementById('products-container');
    productsContainer.innerHTML = '';

    if (!phones || phones.length === 0) {
        productsContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #ef4444; font-weight: 600; font-size: 16px;">No phones found! Try searching for something else like "samsung", "oppo", or "iphone".</p>`;
        return;
    }

    const firstSixPhones = phones.slice(0, 6);

    firstSixPhones.forEach(phone => {
        const phoneCard = document.createElement('div');
        phoneCard.classList.add('card');
        phoneCard.innerHTML = `
            <div class="card-img-container">
                <img src="${phone.image}" alt="${phone.phone_name}" class="card-img">
            </div>
            <h3 class="card-title">${phone.phone_name}</h3>
            <p class="card-desc">
                High-end performance and refined design, tailored for your daily demands.
            </p>
            <p class="card-price">$ 999</p>
            <button class="btn-primary card-btn">Show Details</button>
        `;
        
        productsContainer.appendChild(phoneCard);
    });
};

const handleSearch = () => {
    const searchInput = document.getElementById('search-input');
    const searchText = searchInput.value.trim();
    if (searchText) {
        loadPhones(searchText);
    }
};

document.getElementById('search-btn').addEventListener('click', handleSearch);

document.getElementById('search-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

loadPhones('iphone');