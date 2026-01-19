// Global variables
let allCountries = [];
let filteredCountries = [];

// API URL
const API_URL = 'https://restcountries.com/v3.1/all';

// Load data when page loads
document.addEventListener('DOMContentLoaded', function() {
    fetchCountries();
});

// Fetch countries from API
async function fetchCountries() {
    // Show loading state
    showLoading();

    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Process and store data
        allCountries = data.map(country => ({
            name: country.name.common,
            capital: country.capital ? country.capital[0] : 'N/A',
            population: country.population || 0,
            area: country.area || 0,
            region: country.region || 'Unknown',
            flag: country.flags.svg || country.flags.png,
            languages: country.languages ? Object.values(country.languages).join(', ') : 'N/A',
            currencies: country.currencies ? Object.values(country.currencies).map(c => c.name).join(', ') : 'N/A'
        }));

        filteredCountries = [...allCountries];
        
        // Display data
        displayCountries();
        displayStats();
        hideLoading();
        
    } catch (error) {
        console.error('Error fetching countries:', error);
        showError(error.message);
    }
}

// Show loading state
function showLoading() {
    document.getElementById('loadingState').classList.remove('hidden');
    document.getElementById('errorState').classList.add('hidden');
    document.getElementById('statsContainer').classList.add('hidden');
    document.getElementById('countriesGrid').classList.add('hidden');
    document.getElementById('noResults').classList.add('hidden');
}

// Hide loading state
function hideLoading() {
    document.getElementById('loadingState').classList.add('hidden');
    document.getElementById('statsContainer').classList.remove('hidden');
    document.getElementById('countriesGrid').classList.remove('hidden');
}

// Show error state
function showError(message) {
    document.getElementById('loadingState').classList.add('hidden');
    document.getElementById('errorState').classList.remove('hidden');
    document.getElementById('statsContainer').classList.add('hidden');
    document.getElementById('countriesGrid').classList.add('hidden');
    document.getElementById('errorMessage').textContent = message || 'Failed to load data. Please try again.';
}

// Display statistics
function displayStats() {
    const totalCountries = allCountries.length;
    const totalPopulation = allCountries.reduce((sum, country) => sum + country.population, 0);
    const totalArea = allCountries.reduce((sum, country) => sum + country.area, 0);

    document.getElementById('totalCountries').textContent = totalCountries.toLocaleString();
    document.getElementById('totalPopulation').textContent = formatNumber(totalPopulation);
    document.getElementById('totalArea').textContent = formatNumber(totalArea) + ' km²';
}

// Display countries
function displayCountries() {
    const grid = document.getElementById('countriesGrid');
    const noResults = document.getElementById('noResults');
    
    grid.innerHTML = '';

    if (filteredCountries.length === 0) {
        grid.classList.add('hidden');
        noResults.classList.remove('hidden');
        return;
    }

    noResults.classList.add('hidden');
    grid.classList.remove('hidden');

    // Sort by population (largest first) and limit to first 50 for performance
    const displayCountries = filteredCountries
        .sort((a, b) => b.population - a.population)
        .slice(0, 50);

    displayCountries.forEach(country => {
        const card = document.createElement('div');
        card.className = 'country-card';
        card.innerHTML = `
            <img src="${country.flag}" alt="${country.name} flag" class="country-flag" loading="lazy">
            <div class="country-info">
                <h3 class="country-name">${country.name}</h3>
                <div class="country-details">
                    <div class="detail-item">
                        <span class="detail-icon">👥</span>
                        <span class="detail-label">Population:</span>
                        <span class="detail-value">${formatNumber(country.population)}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-icon">📍</span>
                        <span class="detail-label">Region:</span>
                        <span class="detail-value">${country.region}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-icon">🗺️</span>
                        <span class="detail-label">Area:</span>
                        <span class="detail-value">${formatNumber(country.area)} km²</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-icon">💬</span>
                        <span class="detail-label">Languages:</span>
                        <span class="detail-value">${country.languages}</span>
                    </div>
                </div>
                <div class="country-capital">
                    🏛️ Capital: ${country.capital}
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Filter countries based on search
function filterCountries() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (searchTerm === '') {
        filteredCountries = [...allCountries];
    } else {
        filteredCountries = allCountries.filter(country => 
            country.name.toLowerCase().includes(searchTerm) ||
            country.capital.toLowerCase().includes(searchTerm) ||
            country.region.toLowerCase().includes(searchTerm)
        );
    }
    
    displayCountries();
}

// Refresh data
function refreshData() {
    const refreshBtn = document.getElementById('refreshBtn');
    const searchInput = document.getElementById('searchInput');
    
    // Clear search
    searchInput.value = '';
    
    // Disable button temporarily
    refreshBtn.disabled = true;
    refreshBtn.style.opacity = '0.6';
    
    // Add rotation animation
    const icon = refreshBtn.querySelector('.refresh-icon');
    icon.style.animation = 'spin 1s linear infinite';
    
    // Fetch fresh data
    fetchCountries().then(() => {
        // Re-enable button
        setTimeout(() => {
            refreshBtn.disabled = false;
            refreshBtn.style.opacity = '1';
            icon.style.animation = '';
        }, 1000);
    });
}

// Format large numbers
function formatNumber(num) {
    if (num >= 1000000000) {
        return (num / 1000000000).toFixed(2) + 'B';
    } else if (num >= 1000000) {
        return (num / 1000000).toFixed(2) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(2) + 'K';
    }
    return num.toLocaleString();
}