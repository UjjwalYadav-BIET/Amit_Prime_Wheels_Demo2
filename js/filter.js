// =====================================================
// AMIT PRIME WHEELS - Filter JavaScript
// =====================================================

document.addEventListener('DOMContentLoaded', function() {
  // Only run on cars page
  if (!document.getElementById('carGrid')) return;

  initFilters();
  populateFilterOptions();
});

// =====================================================
// INITIALIZATION
// =====================================================

function initFilters() {
  // Category filters
  const categoryFilters = document.querySelectorAll('input[name="category"]');
  categoryFilters.forEach(filter => {
    filter.addEventListener('change', applyFilters);
  });

  // City filters
  const cityFilters = document.querySelectorAll('input[name="city"]');
  cityFilters.forEach(filter => {
    filter.addEventListener('change', applyFilters);
  });

  // Price range filters
  const priceMin = document.getElementById('priceMin');
  const priceMax = document.getElementById('priceMax');
  if (priceMin) priceMin.addEventListener('input', debounce(applyFilters, 500));
  if (priceMax) priceMax.addEventListener('input', debounce(applyFilters, 500));

  // Fuel type filters
  const fuelFilters = document.querySelectorAll('input[name="fuelType"]');
  fuelFilters.forEach(filter => {
    filter.addEventListener('change', applyFilters);
  });

  // Transmission filters
  const transmissionFilters = document.querySelectorAll('input[name="transmission"]');
  transmissionFilters.forEach(filter => {
    filter.addEventListener('change', applyFilters);
  });

  // Sort by
  const sortSelect = document.getElementById('sortBy');
  if (sortSelect) {
    sortSelect.addEventListener('change', applyFilters);
  }

  // Reset filters
  const resetBtn = document.getElementById('resetFilters');
  if (resetBtn) {
    resetBtn.addEventListener('click', resetFilters);
  }

  // Search input
  const searchInput = document.getElementById('searchCars');
  if (searchInput) {
    searchInput.addEventListener('input', debounce(applyFilters, 300));
  }
}

function populateFilterOptions() {
  // Populate category options from data
  const categories = [...new Set(carData.map(car => car.category))];
  const categoryContainer = document.getElementById('categoryFilters');
  if (categoryContainer) {
    categoryContainer.innerHTML = categories.map(cat => `
      <label class="filter-option">
        <input type="checkbox" name="category" value="${cat}">
        <span>${cat}</span>
      </label>
    `).join('');

    // Re-attach event listeners
    categoryContainer.querySelectorAll('input[name="category"]').forEach(filter => {
      filter.addEventListener('change', applyFilters);
    });
  }

  // Populate city options from data
  const cities = [...new Set(carData.map(car => car.city))];
  const cityContainer = document.getElementById('cityFilters');
  if (cityContainer) {
    cityContainer.innerHTML = cities.map(city => `
      <label class="filter-option">
        <input type="checkbox" name="city" value="${city}">
        <span>${city}</span>
      </label>
    `).join('');

    // Re-attach event listeners
    cityContainer.querySelectorAll('input[name="city"]').forEach(filter => {
      filter.addEventListener('change', applyFilters);
    });
  }

  // Populate fuel type options
  const fuelTypes = [...new Set(carData.map(car => car.fuelType))];
  const fuelContainer = document.getElementById('fuelFilters');
  if (fuelContainer) {
    fuelContainer.innerHTML = fuelTypes.map(fuel => `
      <label class="filter-option">
        <input type="checkbox" name="fuelType" value="${fuel}">
        <span>${fuel}</span>
      </label>
    `).join('');

    // Re-attach event listeners
    fuelContainer.querySelectorAll('input[name="fuelType"]').forEach(filter => {
      filter.addEventListener('change', applyFilters);
    });
  }

  // Populate transmission options
  const transmissions = [...new Set(carData.map(car => car.transmission))];
  const transmissionContainer = document.getElementById('transmissionFilters');
  if (transmissionContainer) {
    transmissionContainer.innerHTML = transmissions.map(trans => `
      <label class="filter-option">
        <input type="checkbox" name="transmission" value="${trans}">
        <span>${trans}</span>
      </label>
    `).join('');

    // Re-attach event listeners
    transmissionContainer.querySelectorAll('input[name="transmission"]').forEach(filter => {
      filter.addEventListener('change', applyFilters);
    });
  }
}

// =====================================================
// FILTER LOGIC
// =====================================================

function applyFilters() {
  let filteredCars = [...carData];

  // Category filter
  const selectedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked')).map(cb => cb.value);
  if (selectedCategories.length > 0) {
    filteredCars = filteredCars.filter(car => selectedCategories.includes(car.category));
  }

  // City filter
  const selectedCities = Array.from(document.querySelectorAll('input[name="city"]:checked')).map(cb => cb.value);
  if (selectedCities.length > 0) {
    filteredCars = filteredCars.filter(car => selectedCities.includes(car.city));
  }

  // Price range filter
  const priceMin = parseInt(document.getElementById('priceMin')?.value) || 0;
  const priceMax = parseInt(document.getElementById('priceMax')?.value) || Infinity;
  filteredCars = filteredCars.filter(car => car.pricePerDay >= priceMin && car.pricePerDay <= priceMax);

  // Fuel type filter
  const selectedFuelTypes = Array.from(document.querySelectorAll('input[name="fuelType"]:checked')).map(cb => cb.value);
  if (selectedFuelTypes.length > 0) {
    filteredCars = filteredCars.filter(car => selectedFuelTypes.includes(car.fuelType));
  }

  // Transmission filter
  const selectedTransmissions = Array.from(document.querySelectorAll('input[name="transmission"]:checked')).map(cb => cb.value);
  if (selectedTransmissions.length > 0) {
    filteredCars = filteredCars.filter(car => selectedTransmissions.includes(car.transmission));
  }

  // Search filter
  const searchTerm = document.getElementById('searchCars')?.value.toLowerCase() || '';
  if (searchTerm) {
    filteredCars = filteredCars.filter(car =>
      car.name.toLowerCase().includes(searchTerm) ||
      car.brand.toLowerCase().includes(searchTerm) ||
      car.category.toLowerCase().includes(searchTerm)
    );
  }

  // Sort
  const sortBy = document.getElementById('sortBy')?.value || 'default';
  filteredCars = sortCars(filteredCars, sortBy);

  // Update UI
  renderFilteredCars(filteredCars);
  updateResultsCount(filteredCars.length);
}

function sortCars(cars, sortBy) {
  const sortedCars = [...cars];

  switch (sortBy) {
    case 'price-low':
      return sortedCars.sort((a, b) => a.pricePerDay - b.pricePerDay);
    case 'price-high':
      return sortedCars.sort((a, b) => b.pricePerDay - a.pricePerDay);
    case 'name-a':
      return sortedCars.sort((a, b) => a.name.localeCompare(b.name));
    case 'name-z':
      return sortedCars.sort((a, b) => b.name.localeCompare(a.name));
    default:
      return sortedCars;
  }
}

function renderFilteredCars(cars) {
  const carGrid = document.getElementById('carGrid');
  if (!carGrid) return;

  if (cars.length === 0) {
    carGrid.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <div class="empty-state-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
        </div>
        <h3>No cars found</h3>
        <p>Try adjusting your filters to see more options.</p>
        <button class="btn btn-primary" onclick="resetFilters()">Reset Filters</button>
      </div>
    `;
    return;
  }

  carGrid.innerHTML = cars.map(car => createCarCardHTML(car)).join('');

  // Add click handlers
  carGrid.querySelectorAll('.car-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (!e.target.closest('.car-favorite')) {
        const carId = card.dataset.carId;
        window.location.href = `car-details.html?id=${carId}`;
      }
    });
  });
}

function createCarCardHTML(car) {
  return `
    <div class="car-card" data-car-id="${car.id}">
      <div class="car-image">
        <img src="${car.image}" alt="${car.name}" loading="lazy">
        <span class="car-badge">${car.category}</span>
        <div class="car-favorite" onclick="toggleFavorite(event, ${car.id})">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </div>
      </div>
      <div class="car-content">
        <h3 class="car-title">${car.name}</h3>
        <div class="car-meta">
          <span class="car-meta-item">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            ${car.city}
          </span>
          <span class="car-meta-item">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M12 6v6l4 2"></path>
            </svg>
            ${car.transmission}
          </span>
          <span class="car-meta-item">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
            ${car.seats} Seats
          </span>
        </div>
        <div class="car-footer">
          <div class="car-price">
            ₹${car.pricePerDay.toLocaleString('en-IN')}<span>/day</span>
          </div>
          <a href="car-details.html?id=${car.id}" class="car-action">
            View Details
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  `;
}

function updateResultsCount(count) {
  const resultsCount = document.getElementById('resultsCount');
  if (resultsCount) {
    resultsCount.textContent = `${count} car${count !== 1 ? 's' : ''} found`;
  }
}

function resetFilters() {
  // Uncheck all filters
  document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.checked = false;
  });

  // Reset price inputs
  const priceMin = document.getElementById('priceMin');
  const priceMax = document.getElementById('priceMax');
  if (priceMin) priceMin.value = '';
  if (priceMax) priceMax.value = '';

  // Reset sort
  const sortSelect = document.getElementById('sortBy');
  if (sortSelect) sortSelect.value = 'default';

  // Reset search
  const searchInput = document.getElementById('searchCars');
  if (searchInput) searchInput.value = '';

  // Apply filters
  applyFilters();
}

// =====================================================
// UTILITY FUNCTIONS
// =====================================================

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Make toggleFavorite globally available
window.toggleFavorite = function(e, carId) {
  e.stopPropagation();
  const icon = e.currentTarget.querySelector('svg');

  if (icon.style.fill === 'red') {
    icon.style.fill = 'none';
    icon.style.stroke = 'currentColor';
    showToast('Removed from favorites', 'success');
  } else {
    icon.style.fill = 'red';
    icon.style.stroke = 'red';
    showToast('Added to favorites', 'success');
  }
};

// Make resetFilters globally available
window.resetFilters = resetFilters;
