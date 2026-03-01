// =====================================================
// AMIT PRIME WHEELS - Booking JavaScript
// =====================================================

let selectedCar = null;
let bookingData = null;

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  // Check which page we're on
  if (document.getElementById('carDetailsPage')) {
    initCarDetails();
  } else if (document.getElementById('bookingPage')) {
    initBookingPage();
  } else if (document.getElementById('dashboardPage')) {
    initDashboard();
  }
});

// =====================================================
// CAR DETAILS PAGE
// =====================================================

function initCarDetails() {
  const params = new URLSearchParams(window.location.search);
  const carId = params.get('id');

  if (!carId) {
    window.location.href = 'cars.html';
    return;
  }

  selectedCar = carData.find(c => c.id === parseInt(carId));

  if (!selectedCar) {
    window.location.href = 'cars.html';
    return;
  }

  renderCarDetails();
  initDatePickers();
  initGallery();
}

function renderCarDetails() {
  // Update car info
  document.getElementById('carTitle').textContent = selectedCar.name;
  document.getElementById('carCategory').textContent = selectedCar.category;
  document.getElementById('carPrice').textContent = `₹${selectedCar.pricePerDay.toLocaleString('en-IN')}`;

  // Update specs
  document.getElementById('specEngine').textContent = selectedCar.specifications.engine;
  document.getElementById('specMileage').textContent = selectedCar.specifications.mileage;
  document.getElementById('specBootSpace').textContent = selectedCar.specifications.bootSpace;
  document.getElementById('specSeats').textContent = `${selectedCar.seats} Seats`;

  // Update features
  const featuresList = document.getElementById('featuresList');
  featuresList.innerHTML = selectedCar.specifications.features.map(feature =>
    `<li><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>${feature}</li>`
  ).join('');

  // Update description
  document.getElementById('carDescription').textContent = selectedCar.description;

  // Update gallery
  const galleryMain = document.getElementById('galleryMain');
  galleryMain.innerHTML = `<img src="${selectedCar.images[0]}" alt="${selectedCar.name}">`;

  const galleryThumbs = document.getElementById('galleryThumbs');
  galleryThumbs.innerHTML = selectedCar.images.map((img, index) => `
    <div class="gallery-thumb ${index === 0 ? 'active' : ''}" data-index="${index}">
      <img src="${img}" alt="${selectedCar.name}">
    </div>
  `).join('');

  // Update hidden car ID
  document.getElementById('selectedCarId').value = selectedCar.id;

  // Set minimum date to today
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('pickupDate').min = today;
  document.getElementById('returnDate').min = today;
}

function initDatePickers() {
  const pickupDate = document.getElementById('pickupDate');
  const returnDate = document.getElementById('returnDate');

  pickupDate.addEventListener('change', calculatePrice);
  returnDate.addEventListener('change', calculatePrice);
}

function calculatePrice() {
  const pickupDate = document.getElementById('pickupDate').value;
  const returnDate = document.getElementById('returnDate').value;

  if (!pickupDate || !returnDate) {
    updatePriceCalculation(0, 0, 0);
    return;
  }

  const pickup = new Date(pickupDate);
  const returnD = new Date(returnDate);

  if (returnD <= pickup) {
    showToast('Return date must be after pickup date', 'error');
    updatePriceCalculation(0, 0, 0);
    return;
  }

  const days = Math.ceil((returnD - pickup) / (1000 * 60 * 60 * 24));
  const subtotal = days * selectedCar.pricePerDay;
  const tax = Math.round(subtotal * 0.12); // 12% GST
  const total = subtotal + tax;

  updatePriceCalculation(days, subtotal, total);

  // Store booking data
  bookingData = {
    carId: selectedCar.id,
    carName: selectedCar.name,
    carImage: selectedCar.image,
    pickupDate,
    returnDate,
    days,
    pricePerDay: selectedCar.pricePerDay,
    subtotal,
    tax,
    total
  };
}

function updatePriceCalculation(days, subtotal, total) {
  document.getElementById('calcDays').textContent = days;
  document.getElementById('calcDaysText').textContent = days === 1 ? 'day' : 'days';
  document.getElementById('calcSubtotal').textContent = `₹${subtotal.toLocaleString('en-IN')}`;
  document.getElementById('calcTax').textContent = `₹${tax.toLocaleString('en-IN')}`;
  document.getElementById('calcTotal').textContent = `₹${total.toLocaleString('en-IN')}`;

  // Update hidden inputs
  document.getElementById('bookingDays').value = days;
  document.getElementById('bookingTotal').value = total;
}

let tax = 0;

function initGallery() {
  const thumbs = document.querySelectorAll('.gallery-thumb');
  const mainImage = document.querySelector('#galleryMain img');

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      mainImage.src = selectedCar.images[parseInt(thumb.dataset.index)];
    });
  });
}

// =====================================================
// BOOKING PAGE
// =====================================================

function initBookingPage() {
  // Get booking data from sessionStorage or URL
  const savedBooking = sessionStorage.getItem('amitPrimeWheelsBooking');

  if (!savedBooking) {
    window.location.href = 'cars.html';
    return;
  }

  bookingData = JSON.parse(savedBooking);

  // Check if user is logged in
  const user = JSON.parse(localStorage.getItem('amitPrimeWheelsUser'));
  if (!user) {
    showToast('Please login to complete your booking', 'error');
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 1500);
    return;
  }

  // Pre-fill user info
  document.getElementById('bookingName').value = user.name || '';
  document.getElementById('bookingEmail').value = user.email || '';
  document.getElementById('bookingPhone').value = user.phone || '';

  renderBookingSummary();
  initPaymentMethods();
  initBookingForm();
}

function renderBookingSummary() {
  document.getElementById('summaryCarName').textContent = bookingData.carName;
  document.getElementById('summaryCarImage').src = bookingData.carImage;
  document.getElementById('summaryPickupDate').textContent = formatDate(bookingData.pickupDate);
  document.getElementById('summaryReturnDate').textContent = formatDate(bookingData.returnDate);
  document.getElementById('summaryDays').textContent = `${bookingData.days} ${bookingData.days === 1 ? 'day' : 'days'}`;
  document.getElementById('summaryPricePerDay').textContent = `₹${bookingData.pricePerDay.toLocaleString('en-IN')}/day`;
  document.getElementById('summarySubtotal').textContent = `₹${bookingData.subtotal.toLocaleString('en-IN')}`;
  document.getElementById('summaryTax').textContent = `₹${bookingData.tax.toLocaleString('en-IN')}`;
  document.getElementById('summaryTotal').textContent = `₹${bookingData.total.toLocaleString('en-IN')}`;
}

function initPaymentMethods() {
  const paymentOptions = document.querySelectorAll('.payment-option');

  paymentOptions.forEach(option => {
    option.addEventListener('click', () => {
      paymentOptions.forEach(o => o.classList.remove('selected'));
      option.classList.add('selected');
      option.querySelector('input').checked = true;
    });
  });
}

function initBookingForm() {
  const bookingForm = document.getElementById('bookingForm');

  bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Get selected payment method
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

    if (!paymentMethod) {
      showToast('Please select a payment method', 'error');
      return;
    }

    // Validate form
    const name = document.getElementById('bookingName').value;
    const email = document.getElementById('bookingEmail').value;
    const phone = document.getElementById('bookingPhone').value;
    const address = document.getElementById('bookingAddress').value;

    if (!name || !email || !phone || !address) {
      showToast('Please fill in all required fields', 'error');
      return;
    }

    // Get user
    const user = JSON.parse(localStorage.getItem('amitPrimeWheelsUser'));

    // Create booking
    const booking = {
      id: 'BK' + Date.now(),
      userId: user.id,
      carId: bookingData.carId,
      carName: bookingData.carName,
      carImage: bookingData.carImage,
      pickupDate: bookingData.pickupDate,
      returnDate: bookingData.returnDate,
      days: bookingData.days,
      pricePerDay: bookingData.pricePerDay,
      subtotal: bookingData.subtotal,
      tax: bookingData.tax,
      total: bookingData.total,
      paymentMethod,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };

    // Save booking
    const bookings = JSON.parse(localStorage.getItem('amitPrimeWheelsBookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('amitPrimeWheelsBookings', JSON.stringify(bookings));

    // Clear session storage
    sessionStorage.removeItem('amitPrimeWheelsBooking');

    // Show success message
    showToast('Booking confirmed! Redirecting to dashboard...', 'success');

    // Redirect to dashboard
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 2000);
  });
}

// =====================================================
// DASHBOARD
// =====================================================

function initDashboard() {
  // Check if user is logged in
  const user = JSON.parse(localStorage.getItem('amitPrimeWheelsUser'));

  if (!user) {
    showToast('Please login to view your dashboard', 'error');
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 1500);
    return;
  }

  // Update user info
  document.getElementById('dashboardUserName').textContent = user.name;
  document.getElementById('dashboardUserEmail').textContent = user.email;
  document.getElementById('userAvatar').textContent = getInitials(user.name);

  // Load bookings
  loadBookings();
}

function loadBookings() {
  const user = JSON.parse(localStorage.getItem('amitPrimeWheelsUser'));
  const allBookings = JSON.parse(localStorage.getItem('amitPrimeWheelsBookings') || '[]');
  const userBookings = allBookings.filter(b => b.userId === user.id);

  const bookingsTable = document.getElementById('bookingsTableBody');

  if (userBookings.length === 0) {
    bookingsTable.innerHTML = `
      <tr>
        <td colspan="6" class="text-center">
          <div class="empty-state">
            <div class="empty-state-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </div>
            <h3>No bookings yet</h3>
            <p>You haven't made any bookings. Start exploring our cars!</p>
            <a href="cars.html" class="btn btn-primary">Browse Cars</a>
          </div>
        </td>
      </tr>
    `;
    return;
  }

  bookingsTable.innerHTML = userBookings.map(booking => {
    const statusClass = getStatusClass(booking.status);
    const isPast = new Date(booking.returnDate) < new Date();

    return `
      <tr>
        <td>
          <div class="booking-car-info">
            <img src="${booking.carImage}" alt="${booking.carName}">
            <div>
              <strong>${booking.carName}</strong>
              <span>${booking.days} days</span>
            </div>
          </div>
        </td>
        <td>${formatDate(booking.pickupDate)}</td>
        <td>${formatDate(booking.returnDate)}</td>
        <td>₹${booking.total.toLocaleString('en-IN')}</td>
        <td><span class="status-badge ${statusClass}">${booking.status}</span></td>
        <td>
          ${booking.status === 'confirmed' && !isPast
            ? `<button class="btn btn-sm btn-danger" onclick="cancelBooking('${booking.id}')">Cancel</button>`
            : '-'
          }
        </td>
      </tr>
    `;
  }).join('');
}

function getStatusClass(status) {
  switch (status) {
    case 'confirmed': return 'confirmed';
    case 'pending': return 'pending';
    case 'cancelled': return 'cancelled';
    case 'completed': return 'completed';
    default: return '';
  }
}

function cancelBooking(bookingId) {
  if (!confirm('Are you sure you want to cancel this booking?')) {
    return;
  }

  const allBookings = JSON.parse(localStorage.getItem('amitPrimeWheelsBookings') || '[]');
  const updatedBookings = allBookings.map(b => {
    if (b.id === bookingId) {
      return { ...b, status: 'cancelled' };
    }
    return b;
  });

  localStorage.setItem('amitPrimeWheelsBookings', JSON.stringify(updatedBookings));

  showToast('Booking cancelled successfully', 'success');
  loadBookings();
}

// =====================================================
// UTILITY FUNCTIONS
// =====================================================

function formatDate(dateString) {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-IN', options);
}

function getInitials(name) {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
}

// Store booking data when proceeding from car details
function proceedToBooking() {
  if (!bookingData) {
    showToast('Please select dates first', 'error');
    return;
  }

  sessionStorage.setItem('amitPrimeWheelsBooking', JSON.stringify(bookingData));
  window.location.href = 'booking.html';
}

// Make functions globally available
window.proceedToBooking = proceedToBooking;
window.cancelBooking = cancelBooking;
