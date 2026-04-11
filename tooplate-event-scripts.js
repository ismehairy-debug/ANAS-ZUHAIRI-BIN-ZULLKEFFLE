// Tunggu sehingga seluruh website siap loading baru jalankan script
document.addEventListener('DOMContentLoaded', () => {

   // --- 1. DARK MODE TOGGLE ---
   const lightModeBtn = document.getElementById('lightMode');
   const darkModeBtn = document.getElementById('darkMode');
   const htmlElement = document.documentElement;

   const currentTheme = localStorage.getItem('theme') || 'dark';
   htmlElement.setAttribute('data-theme', currentTheme);

   if (currentTheme === 'dark') {
      if (darkModeBtn) darkModeBtn.classList.add('active');
   } else {
      if (lightModeBtn) lightModeBtn.classList.add('active');
   }

   if (lightModeBtn) {
      lightModeBtn.addEventListener('click', () => {
         htmlElement.setAttribute('data-theme', 'light');
         localStorage.setItem('theme', 'light');
         lightModeBtn.classList.add('active');
         if (darkModeBtn) darkModeBtn.classList.remove('active');
      });
   }

   if (darkModeBtn) {
      darkModeBtn.addEventListener('click', () => {
         htmlElement.setAttribute('data-theme', 'dark');
         localStorage.setItem('theme', 'dark');
         darkModeBtn.classList.add('active');
         if (lightModeBtn) lightModeBtn.classList.remove('active');
      });
   }

   // --- 2. COUNTDOWN TIMER (Format YYYY/MM/DD kebal ralat) ---
   function updateCountdown() {
      // Guna tanda '/' berbanding '-' supaya Safari (iPhone) tak pening
      const eventDate = new Date('2026/04/18 11:00:00').getTime();
      const now = new Date().getTime();
      const difference = eventDate - now;

      const daysEl = document.getElementById('days');
      const hoursEl = document.getElementById('hours');
      const minutesEl = document.getElementById('minutes');
      const secondsEl = document.getElementById('seconds');

      if (difference > 0) {
         const days = Math.floor(difference / (1000 * 60 * 60 * 24));
         const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
         const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
         const seconds = Math.floor((difference % (1000 * 60)) / 1000);

         if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
         if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
         if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
         if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
      } else {
         if (daysEl) daysEl.textContent = '00';
         if (hoursEl) hoursEl.textContent = '00';
         if (minutesEl) minutesEl.textContent = '00';
         if (secondsEl) secondsEl.textContent = '00';
      }
   }

   updateCountdown();
   setInterval(updateCountdown, 1000);

   // --- 3. GOOGLE SHEETS & TELEGRAM NOTIFICATION ---
   const scriptURL = 'https://script.google.com/macros/s/AKfycbysACZHSs2sNyguJd8DA-9s6rEP38GwH_0FGJq41fO4KE5gyW0XClPXm4yAO0YT7-TtjA/exec';
   const rsvpForm = document.getElementById('rsvpForm');
   const successMessage = document.getElementById('successMessage');

   if (rsvpForm) {
      rsvpForm.addEventListener('submit', function (e) {
         e.preventDefault();

         const submitBtn = rsvpForm.querySelector('button[type="submit"]');
         const originalBtnText = submitBtn.textContent;
         submitBtn.textContent = 'Menghantar...';
         submitBtn.disabled = true;

         const formData = new FormData(rsvpForm);
         const data = {
            firstName: formData.get('fullName'), 
            lastName: '-', 
            email: formData.get('email'),
            phone: formData.get('phone'),
            attending: formData.get('attending'),
            guests: formData.get('guests'),
            dietary: formData.get('dietary')
         };

         fetch(scriptURL, {
               method: 'POST',
               mode: 'no-cors', 
               headers: { 'Content-Type': 'text/plain' },
               body: JSON.stringify(data)
            })
            .then(() => {
               // Detail Lokasi untuk dimasukkan dalam Google Calendar tetamu
               const eventTitle = encodeURIComponent("Majlis Kesyukuran & Doa Selamat");
               const eventLocation = encodeURIComponent("17 Jln Kodiang, Kedah");
               const eventDetails = encodeURIComponent("Jemputan ke Majlis Kesyukuran Keluarga Zullkeffle & Nor Ana Aziati");
               const gCalLink = `https://www.google.com/calendar/render?action=TEMPLATE&text=${eventTitle}&details=${eventDetails}&location=${eventLocation}&dates=20260418T030000Z%2F20260418T100000Z`;
               
               const calendarBtn = document.getElementById('calendarBtn');
               if (calendarBtn) calendarBtn.href = gCalLink;

               if (successMessage) successMessage.classList.add('show');
               rsvpForm.reset();
               
               submitBtn.textContent = originalBtnText;
               submitBtn.disabled = false;

               if (successMessage) successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            })
            .catch(error => {
               console.error('Error:', error);
               alert('Maaf, ada ralat sambungan semasa menghantar RSVP. Sila cuba lagi.');
               submitBtn.textContent = originalBtnText;
               submitBtn.disabled = false;
            });
      });
   }
});