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

// Countdown Timer - FIX APPLIED HERE
function updateCountdown() {
   // Format changed to 'Month DD, YYYY HH:MM:SS' to fix the "00 00 00 00" error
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

// Form Handling - EMAIL SENDER ADDED HERE
const rsvpForm = document.getElementById('rsvpForm');
const successMessage = document.getElementById('successMessage');

rsvpForm.addEventListener('submit', function (e) {
   e.preventDefault();

   const formData = new FormData(rsvpForm);
   
   // Translated labels so the email you receive is clean and easy to read
   const data = {
      Nama_Pertama: formData.get('firstName'),
      Nama_Akhir: formData.get('lastName'),
      Emel: formData.get('email'),
      Telefon: formData.get('phone'),
      Kehadiran: formData.get('attending'),
      Jumlah_Tetamu: formData.get('guests'),
      Ucapan: formData.get('dietary'),
      Masa_Hantar: new Date().toLocaleString()
   };

   // Your FormSubmit URL linked to your email
   const scriptURL = 'https://formsubmit.co/ajax/ismehairy@gmail.com';

   // Send to FormSubmit via AJAX
   fetch(scriptURL, {
         method: 'POST',
         headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
         },
         body: JSON.stringify(data)
      })
      .then(response => response.json())
      .then(result => {
         console.log('Success:', result);

         // Show success message
         successMessage.classList.add('show');
         rsvpForm.reset();

         setTimeout(() => {
            successMessage.classList.remove('show');
         }, 5000);

         successMessage.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
         });
      })
      .catch(error => {
         console.error('Error:', error);
         alert('Maaf, ada ralat semasa menghantar RSVP. Sila cuba lagi.');
      });
});