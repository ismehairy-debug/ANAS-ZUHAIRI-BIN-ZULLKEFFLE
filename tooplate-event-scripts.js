// Dark Mode Toggle
const lightModeBtn = document.getElementById('lightMode');
const darkModeBtn = document.getElementById('darkMode');
const htmlElement = document.documentElement;

const currentTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', currentTheme);

if (currentTheme === 'dark') {
   darkModeBtn.classList.add('active');
} else {
   lightModeBtn.classList.add('active');
}

lightModeBtn.addEventListener('click', () => {
   htmlElement.setAttribute('data-theme', 'light');
   localStorage.setItem('theme', 'light');
   lightModeBtn.classList.add('active');
   darkModeBtn.classList.remove('active');
});

darkModeBtn.addEventListener('click', () => {
   htmlElement.setAttribute('data-theme', 'dark');
   localStorage.setItem('theme', 'dark');
   darkModeBtn.classList.add('active');
   lightModeBtn.classList.remove('active');
});

// Countdown Timer
function updateCountdown() {
   const eventDate = new Date('April 18, 2026 11:00:00').getTime();
   const now = new Date().getTime();
   const difference = eventDate - now;

   if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      document.getElementById('days').textContent = String(days).padStart(2, '0');
      document.getElementById('hours').textContent = String(hours).padStart(2, '0');
      document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
      document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
   } else {
      document.getElementById('days').textContent = '00';
      document.getElementById('hours').textContent = '00';
      document.getElementById('minutes').textContent = '00';
      document.getElementById('seconds').textContent = '00';
   }
}

updateCountdown();
setInterval(updateCountdown, 1000);

// --- LIVE COUNTER & GOOGLE SHEETS FORM HANDLING ---

// Link Google Apps Script anda yang tepat
const scriptURL = 'https://script.google.com/macros/s/AKfycbxqXNRUYwWlin6UvY0HvOiYkg3ZVABG1rkTLRzD1A6hNC9IJhAqZNaVZmjUKu7XkgqtXg/exec';

// 1. Fungsi Dapatkan jumlah tetamu terkini (Live Counter)
function fetchGuestCount() {
   const countDisplay = document.getElementById('liveGuestCount');
   if (!countDisplay) return; 
   
   fetch(scriptURL)
      .then(response => response.json())
      .then(data => {
         countDisplay.textContent = data.total + " Orang";
      })
      .catch(error => {
         console.error('Error fetching count:', error);
         countDisplay.textContent = "Data tidak tersedia";
      });
}

// Jalankan fungsi pengiraan semasa website dibuka
fetchGuestCount();

// 2. Fungsi Hantar data form ke Google Sheets
const rsvpForm = document.getElementById('rsvpForm');
const successMessage = document.getElementById('successMessage');

if (rsvpForm) {
    rsvpForm.addEventListener('submit', function (e) {
       e.preventDefault();

       // Tukar teks butang supaya tetamu tahu data sedang dihantar
       const submitBtn = rsvpForm.querySelector('button[type="submit"]');
       const originalBtnText = submitBtn.textContent;
       submitBtn.textContent = 'Menghantar...';
       submitBtn.disabled = true;

       const formData = new FormData(rsvpForm);
       const data = {
          firstName: formData.get('firstName'),
          lastName: formData.get('lastName'),
          phone: formData.get('phone'),
          attending: formData.get('attending'),
          guests: formData.get('guests'),
          dietary: formData.get('dietary')
       };

       // Hantar ke Google Sheets secara terus (DENGAN BYPASS CORS)
       fetch(scriptURL, {
             method: 'POST',
             mode: 'no-cors', // <--- INI KOD RAHSIA UNTUK ELAK ERROR
             headers: {
                 'Content-Type': 'text/plain'
             },
             body: JSON.stringify(data)
          })
          .then(response => {
             // Tunjuk mesej berjaya
             successMessage.classList.add('show');
             rsvpForm.reset();
             
             // Beri masa 2 saat untuk Google Sheets proses data, kemudian baru update nombor
             setTimeout(() => {
                 fetchGuestCount();
             }, 2000);

             submitBtn.textContent = originalBtnText;
             submitBtn.disabled = false;

             setTimeout(() => { successMessage.classList.remove('show'); }, 5000);
             successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
          })
          .catch(error => {
             console.error('Error:', error);
             alert('Terdapat masalah talian. Sila cuba lagi.');
             submitBtn.textContent = originalBtnText;
             submitBtn.disabled = false;
          });
    });
}