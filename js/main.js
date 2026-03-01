// =====================================================
// AMIT PRIME WHEELS - Main JavaScript
// =====================================================

document.addEventListener('DOMContentLoaded', function() {
  // Initialize all functionalities
  initHeader();
  initMobileMenu();
  initAuth();
  initCarCards();
  initScrollEffects();
  initFormValidation();
});

// =====================================================
// HEADER & NAVIGATION
// =====================================================

function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  });
}

function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (!menuToggle || !navMenu) return;

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close menu when clicking on a link
  const navLinks = navMenu.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
      menuToggle.classList.remove('active');
      navMenu.classList.remove('active');
    }
  });
}

// =====================================================
// AUTHENTICATION
// =====================================================

function initAuth() {
  // Check if user is logged in
  const user = getCurrentUser();
  updateAuthUI(user);

  // Login form submission
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }

  // Register form submission
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.addEventListener('submit', handleRegister);
  }

  // Logout
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', handleLogout);
  }
}

function getCurrentUser() {
  const userData = localStorage.getItem('amitPrimeWheelsUser');
  return userData ? JSON.parse(userData) : null;
}

function updateAuthUI(user) {
  const authButtons = document.getElementById('authButtons');
  const userMenu = document.getElementById('userMenu');
  const userName = document.getElementById('userName');

  if (!authButtons || !userMenu) return;

  if (user) {
    authButtons.style.display = 'none';
    userMenu.style.display = 'flex';
    if (userName) {
      userName.textContent = user.name;
    }
  } else {
    authButtons.style.display = 'flex';
    userMenu.style.display = 'none';
  }
}

function handleLogin(e) {
  e.preventDefault();

 document.getElementBy  const email =Id('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  // Get registered users
  const users = JSON.parse(localStorage.getItem('amitPrimeWheelsUsers') || '[]');

  // Check credentials
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    // Save current user session
    localStorage.setItem('amitPrimeWheelsUser', JSON.stringify(user));
    showToast('Login successful! Redirecting...', 'success');

    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1000);
  } else {
    showToast('Invalid email or password', 'error');
  }
}

function handleRegister(e) {
  e.preventDefault();

  const name = document.getElementById('registerName').value;
  const email = document.getElementById('registerEmail').value;
  const phone = document.getElementById('registerPhone').value;
  const password = document.getElementById('registerPassword').value;
  const confirmPassword = document.getElementById('registerConfirmPassword').value;

  // Validation
  if (password !== confirmPassword) {
    showToast('Passwords do not match', 'error');
    return;
  }

  if (password.length < 6) {
    showToast('Password must be at least 6 characters', 'error');
    return;
  }

  // Get existing users
  const users = JSON.parse(localStorage.getItem('amitPrimeWheelsUsers') || '[]');

  // Check if email already exists
  if (users.some(u => u.email === email)) {
    showToast('Email already registered', 'error');
    return;
  }

  // Add new user
  const newUser = {
    id: Date.now(),
    name,
    email,
    phone,
    password,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  localStorage.setItem('amitPrimeWheelsUsers', JSON.stringify(users));

  // Auto login
  localStorage.setItem('amitPrimeWheelsUser', JSON.stringify(newUser));
  showToast('Registration successful! Redirecting...', 'success');

  setTimeout(() => {
    window.location.href = 'dashboard.html';
  }, 1000);
}

function handleLogout() {
  localStorage.removeItem('amitPrimeWheelsUser');
  showToast('Logged out successfully', 'success');

  setTimeout(() => {
    window.location.href = 'index.html';
  }, 1000);
}

// =====================================================
// CAR CARDS
// =====================================================

function initCarCards() {
  const carGrid = document.getElementById('carGrid');
  if (!carGrid) return;

  // Check if we should display featured cars (home page) or all cars
  const isHomePage = document.querySelector('.featured-cars');
  const carsToDisplay = isHomePage ? carData.slice(0, 6) : carData;

  renderCarCards(carsToDisplay);
}

function renderCarCards(cars) {
  const carGrid = document.getElementById('carGrid');
  if (!carGrid) return;

  carGrid.innerHTML = cars.map(car => createCarCard(car)).join('');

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

function createCarCard(car) {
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

function toggleFavorite(e, carId) {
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
}

// =====================================================
// SCROLL EFFECTS
// =====================================================

function initScrollEffects() {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Animate elements on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fadeInUp');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.car-card, .section-header, .about-content').forEach(el => {
    observer.observe(el);
  });
}

// =====================================================
// FORM VALIDATION
// =====================================================

function initFormValidation() {
  // Contact form
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', handleContactSubmit);
  }

  // Booking form validation
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', handleBookingSubmit);
  }
}

function handleContactSubmit(e) {
  e.preventDefault();

  const name = document.getElementById('contactName').value;
  const email = document.getElementById('contactEmail').value;
  const phone = document.getElementById('contactPhone').value;
  const message = document.getElementById('contactMessage').value;

  // Basic validation
  if (!name || !email || !message) {
    showToast('Please fill in all required fields', 'error');
    return;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showToast('Please enter a valid email address', 'error');
    return;
  }

  // Show success
  showToast('Message sent successfully! We will get back to you soon.', 'success');
  e.target.reset();
}

function handleBookingSubmit(e) {
  e.preventDefault();

  const user = getCurrentUser();
  if (!user) {
    showToast('Please login to complete your booking', 'error');
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 1500);
    return;
  }

  // Validate dates
  const pickupDate = document.getElementById('pickupDate').value;
  const returnDate = document.getElementById('returnDate').value;

  if (!pickupDate || !returnDate) {
    showToast('Please select pickup and return dates', 'error');
    return;
  }

  if (new Date(returnDate) <= new Date(pickupDate)) {
    showToast('Return date must be after pickup date', 'error');
    return;
  }

  // Proceed to payment
  window.location.href = 'booking.html';
}

// =====================================================
// TOAST NOTIFICATIONS
// =====================================================

function showToast(message, type = 'success') {
  // Remove existing toast
  const existingToast = document.querySelector('.toast');
  if (existingToast) {
    existingToast.remove();
  }

  // Create toast
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <div class="toast-icon">
      ${type === 'success'
        ? '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>'
        : '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>'
      }
    </div>
    <span>${message}</span>
  `;

  document.body.appendChild(toast);

  // Show toast
  setTimeout(() => {
    toast.classList.add('show');
  }, 10);

  // Hide toast after 4 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 4000);
}

// =====================================================
// UTILITY FUNCTIONS
// =====================================================

function formatCurrency(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-IN', options);
}

function getURLParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    id: params.get('id'),
    category: params.get('category'),
    city: params.get('city')
  };
}
