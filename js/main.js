// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger?.addEventListener('click', () => {
    navMenu?.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu?.classList.remove('active');
    });
});

// Jadwal Sholat - Get prayer times from API
async function getPrayerTimes() {
    try {
        // Using aladhan.com API for Jakarta (latitude: -6.1944, longitude: 106.8456)
        const response = await fetch(
            'https://api.aladhan.com/v1/timings/-6.1944,106.8456?method=2'
        );
        const data = await response.json();
        
        if (data.success) {
            const timings = data.data.timings;
            
            document.getElementById('subuh').textContent = timings.Fajr;
            document.getElementById('dzuhur').textContent = timings.Dhuhr;
            document.getElementById('ashar').textContent = timings.Asr;
            document.getElementById('maghrib').textContent = timings.Maghrib;
            document.getElementById('isya').textContent = timings.Isha;
        }
    } catch (error) {
        console.error('Error fetching prayer times:', error);
        // Fallback times
        document.getElementById('subuh').textContent = '04:30';
        document.getElementById('dzuhur').textContent = '12:00';
        document.getElementById('ashar').textContent = '15:30';
        document.getElementById('maghrib').textContent = '18:00';
        document.getElementById('isya').textContent = '19:30';
    }
}

// Call prayer times on page load
getPrayerTimes();

// Update prayer times every hour
setInterval(getPrayerTimes, 3600000);

// Form submission handler
const contactForm = document.querySelector('.kontak-form form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;
        
        // Create WhatsApp message
        const whatsappMessage = `Halo, saya ${name} (${email}). ${message}`;
        const whatsappURL = `https://wa.me/628xxxxxxxxx?text=${encodeURIComponent(whatsappMessage)}`;
        
        // Open WhatsApp
        window.open(whatsappURL, '_blank');
        
        // Reset form
        this.reset();
        alert('Pesan Anda akan dikirim melalui WhatsApp');
    });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInDown 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all cards and sections
document.querySelectorAll('.kajian-card, .usaha-card, .kegiatan-item').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Active navigation link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add active class styling to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    .nav-menu a.active {
        color: var(--accent-color);
        font-weight: bold;
    }
`;
document.head.appendChild(style);

console.log('Masjid Al Barkah Website Loaded Successfully');