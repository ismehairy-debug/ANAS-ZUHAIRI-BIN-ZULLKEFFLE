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

// Countdown Timer (DIBAIKI UNTUK SEMUA PERANTI)
function updateCountdown() {
   // Menggunakan format nombor: Tahun, Bulan(0-11), Hari, Jam, Minit, Saat. April = 3.
   const eventDate = new Date(2026, 3, 18, 11, 0, 0).getTime();
   const now = new Date().getTime();
   const difference = eventDate - now;

   if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      // Pastikan elemen wujud sebelum cuba mengubah textContent
      const daysEl = document.getElementById('days');
      const hoursEl = document.getElementById('hours');
      const minutesEl = document.getElementById('minutes');
      const secondsEl = document.getElementById('seconds');

      if (daysEl && hoursEl && minutesEl && secondsEl) {
         daysEl.textContent = String(days).padStart(2, '0');
         hoursEl.textContent = String(hours).padStart(2, '0');
         minutesEl.textContent = String(minutes).padStart(2, '0');
         secondsEl.textContent = String(seconds).padStart(2, '0');
      }
   } else {
      const daysEl = document.getElementById('days');
      const hoursEl = document.getElementById('hours');
      const minutesEl = document.getElementById('minutes');
      const secondsEl = document.getElementById('seconds');

      if (daysEl && hoursEl && minutesEl && secondsEl) {
         daysEl.textContent = '00';
         hoursEl.textContent = '00';
         minutesEl.textContent = '00';
         secondsEl.textContent = '00';
      }
   }
}

// Jalankan segera, kemudian setiap 1 saat
updateCountdown();
setInterval(updateCountdown, 1000);

// --- GOOGLE SHEETS & TELEGRAM NOTIFICATION ---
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
             headers: {
                 'Content-Type': 'text/plain'
             },
             body: JSON.stringify(data)
          })
          .then(() => {
             // Bina pautan Google Calendar untuk tetamu
             const eventTitle = encodeURIComponent("Majlis Kesyukuran & Doa Selamat");
             const eventLocation = encodeURIComponent("43, Kampong Tanjung, Padang Sera, Kodiang, Kedah");
             const eventDetails = encodeURIComponent("Jemputan ke Majlis Kesyukuran Keluarga Zullkeffle & Nor Ana Aziati");
             // Format tarikh: 2026-04-18 (Jam 11:00 AM - 06:00 PM)
             const gCalLink = `https://www.google.com/calendar/render?action=TEMPLATE&text=${eventTitle}&details=${eventDetails}&location=${eventLocation}&dates=20260418T030000Z%2F20260418T100000Z`;
             
             // Masukkan link ke butang kalendar dalam mesej berjaya
             const calendarBtn = document.getElementById('calendarBtn');
             if (calendarBtn) {
                 calendarBtn.href = gCalLink;
             }

             // Tunjuk mesej berjaya
             successMessage.classList.add('show');
             rsvpForm.reset();
             
             submitBtn.textContent = originalBtnText;
             submitBtn.disabled = false;

             successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
          })
          .catch(error => {
             console.error('Error:', error);
             alert('Maaf, ada ralat sambungan semasa menghantar RSVP. Sila semak internet anda dan cuba lagi.');
             submitBtn.textContent = originalBtnText;
             submitBtn.disabled = false;
          });
    });
}