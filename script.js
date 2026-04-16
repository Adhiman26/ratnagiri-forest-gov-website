// Initialize Feather Icons
feather.replace();

// Ticker Pause/Play functionality
const tickerToggle = document.getElementById('tickerToggle');
const tickerContent = document.getElementById('tickerContent');
let isPaused = false;

tickerToggle.addEventListener('click', () => {
  isPaused = !isPaused;
  if (isPaused) {
    tickerContent.classList.add('paused');
    tickerToggle.innerHTML = '<i data-feather="play-circle"></i>';
  } else {
    tickerContent.classList.remove('paused');
    tickerToggle.innerHTML = '<i data-feather="pause-circle"></i>';
  }
  feather.replace(); // Re-initialize icons after DOM change
});

// Simple language toggle visual 
const langEn = document.getElementById('langEn');
const langMr = document.getElementById('langMr');

langEn.addEventListener('click', () => {
  langEn.classList.add('active');
  langMr.classList.remove('active');
  // In a real app, this would trigger content changes or redirect
});

langMr.addEventListener('click', () => {
  langMr.classList.add('active');
  langEn.classList.remove('active');
  // In a real app, this would trigger content changes or redirect
});

// Update the last updated date automatically
const lastUpdated = document.getElementById('lastUpdated');
const today = new Date();
const options = { day: '2-digit', month: 'long', year: 'numeric' };
lastUpdated.textContent = 'Last Updated: ' + today.toLocaleDateString('en-GB', options);
