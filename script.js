
const loadPhones = async (searchText = 'iphone') => {
    try {
        const url = `https://openapi.programming-hero.com/api/phones?search=${searchText}`;
        const res = await fetch(url);
        const data = await res.json();
        
        displayPhones(data.data);
    } catch (error) {
        console.error("API Error:", error);
    }
};


const displayPhones = (phones) => {
    const productsContainer = document.getElementById('products-container');
    
   
    productsContainer.innerHTML = '';

    
    if (!phones || phones.length === 0) {
        productsContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: red;">No phones found! Try another search.</p>`;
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
            <h4 class="card-title">${phone.phone_name}</h4>
            <p class="card-desc">
                There are many variations of passages of available, but the majority have suffered
            </p>
            <p class="card-price">$ 999</p>
            <button class="btn-primary card-btn">Show Details</button>
        `;
        
        productsContainer.appendChild(phoneCard);
    });
};


document.getElementById('search-btn').addEventListener('click', () => {
    const searchInput = document.getElementById('search-input');
    const searchText = searchInput.value.trim();
    if (searchText) {
        loadPhones(searchText);
    }
});


loadPhones('iphone');