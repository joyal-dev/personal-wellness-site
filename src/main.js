// --- 1. Global Setup & Scroll Reveal ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Robust Reveal Observer
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { 
    threshold: 0.05,
    rootMargin: "0px 0px -20px 0px"
});

function initReveal() {
    const reveals = document.querySelectorAll('.reveal:not(.active)');
    reveals.forEach(el => revealObserver.observe(el));
}

// Initial call
initReveal();

// Fallback: Check for elements in view on scroll and load
function checkVisibility() {
    const reveals = document.querySelectorAll('.reveal:not(.active)');
    reveals.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            el.classList.add('active');
        }
    });
}
window.addEventListener('scroll', checkVisibility);
window.addEventListener('load', checkVisibility);

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// --- 2. Modal Logic (Services & Booking) ---
const servicesModal = document.getElementById('servicesModal');
const bookingModal = document.getElementById('bookingModal');
const exploreBtn = document.getElementById('exploreServicesBtn');
const bookNowBtn = document.querySelector('nav .btn-primary'); // Book Now in Nav
const closeServices = document.querySelector('.close-modal');
const closeBooking = document.querySelector('.close-booking');

function openModal(m) {
    if (m) {
        m.style.display = "block";
        document.body.style.overflow = "hidden";
    }
}

function closeModal(m) {
    if (m) {
        m.style.display = "none";
        document.body.style.overflow = "auto";
    }
}

if (exploreBtn) exploreBtn.onclick = () => openModal(servicesModal);
if (bookNowBtn) bookNowBtn.onclick = (e) => {
    e.preventDefault();
    openModal(bookingModal);
};
if (closeServices) closeServices.onclick = () => closeModal(servicesModal);
if (closeBooking) closeBooking.onclick = () => closeModal(bookingModal);

// Use delegation for dynamic triggers
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('explore-trigger')) {
        openModal(servicesModal);
    }
});

window.onclick = (event) => {
    if (event.target == servicesModal) closeModal(servicesModal);
    if (event.target == bookingModal) closeModal(bookingModal);
};

// Booking Form Time Slot Logic
const timeSlots = document.querySelectorAll('.time-slot-btn');
const selectedTimeInput = document.getElementById('selectedTime');

timeSlots.forEach(slot => {
    slot.addEventListener('click', () => {
        timeSlots.forEach(s => s.classList.remove('active'));
        slot.classList.add('active');
        if (selectedTimeInput) selectedTimeInput.value = slot.getAttribute('data-time');
    });
});

// Booking Form Submission
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const time = selectedTimeInput.value;
        if (!time) {
            alert("Please select a booking time.");
            return;
        }
        
        const formData = {
            name: document.getElementById('bookingName').value,
            phone: document.getElementById('bookingPhone').value,
            subject: document.getElementById('bookingSubject').value,
            desc: document.getElementById('bookingDesc').value,
            time: time
        };
        
        console.log("Booking Submitted:", formData);
        alert(`Thank you, ${formData.name}! Your session for ${formData.subject} at ${formData.time} has been requested. We will contact you at ${formData.phone} shortly.`);
        
        bookingForm.reset();
        timeSlots.forEach(s => s.classList.remove('active'));
        if (selectedTimeInput) selectedTimeInput.value = '';
        closeModal(bookingModal);
    });
}


// --- 3. Dynamic Testimonials (20 specific items) ---
const blogGrid = document.getElementById('blogGrid');
const testimonialData = [
    { name: "Srinivas K.", feedback: "The 2026 tech integrated here is seamless. My sleep scores have doubled.", category: "Tech Integration" },
    { name: "Ananya M.", feedback: "Found my inner peace after months of burnout. The sound healing is magic.", category: "Mental Health" },
    { name: "Jason W.", feedback: "The nutritional plans are actually doable for a busy professional.", category: "Nutrition" },
    { name: "Priya R.", feedback: "I feel heard and supported. This isn't just coaching; it's a community.", category: "Community" },
    { name: "Michael T.", feedback: "Recovered from a marathon in half the time thanks to Cryo sessions.", category: "Recovery" },
    { name: "Elena G.", feedback: "The vagus nerve guidance changed my anxiety levels forever.", category: "Nervous System" },
    { name: "David L.", feedback: "Sleek interface and real results. Best wellness investment this year.", category: "General" },
    { name: "Sophia K.", feedback: "Finally, a holistic approach that respects traditional wisdom.", category: "Holistic" },
    { name: "Rahul S.", feedback: "The team wellness sessions transformed our startup culture.", category: "Corporate" },
    { name: "Lila V.", feedback: "Ayurveda made accessible. I love the personalized daily rituals.", category: "Ayurveda" },
    { name: "Noah J.", feedback: "CloudFit AI is scary good. It knows exactly when I need rest.", category: "AI Coaching" },
    { name: "Emma B.", feedback: "The meditation timer is my most-used tool every morning.", category: "Daily Practice" },
    { name: "Zoe X.", feedback: "Gratitude journals and habits made easy. I'm much more consistent.", category: "Habits" },
    { name: "Oliver P.", feedback: "A radical shift in perspective. Truly life-changing energy work.", category: "Soul" },
    { name: "Maya D.", feedback: "The resource library is a goldmine of free, high-quality info.", category: "Resources" },
    { name: "Liam F.", feedback: "I've tried many apps, but the personal touch here is unmatched.", category: "Coaching" },
    { name: "Ava N.", feedback: "Nature-first recovery actually works. My stress levels are at a 5-year low.", category: "Stress" },
    { name: "Oscar Q.", feedback: "Ergonomic advice saved my back during the long coding sessions.", category: "Physical" },
    { name: "Isabella H.", feedback: "Vibrant balance is no longer a dream; it's my daily reality.", category: "Life" },
    { name: "Ryan G.", feedback: "The collective wisdom here is worth every second of your time.", category: "General" }
];

function renderTestimonialsInBlog() {
    if (!blogGrid) return;
    blogGrid.innerHTML = '';
    testimonialData.forEach((item) => {
        const article = document.createElement('article');
        article.className = 'blog-post reveal';
        article.style.padding = '30px';
        article.style.textAlign = 'center';
        article.innerHTML = `
            <div class="category-tag" style="color: var(--secondary); font-size: 0.8rem; font-weight: 700; text-transform: uppercase;">${item.category}</div>
            <p style="font-style: italic; margin: 20px 0;">"${item.feedback}"</p>
            <h4 style="color: var(--primary); font-family: 'Playfair Display', serif;">- ${item.name}</h4>
        `;
        blogGrid.appendChild(article);
    });
    initReveal();
    checkVisibility();
}

const testimonialSlider = document.getElementById('testimonialSlider');
function renderSliderTestimonials() {
    if (!testimonialSlider) return;
    testimonialSlider.innerHTML = `<div class="testimonial-card-small" style="text-align:center;"><p>"Joined by 2500+ souls on the path to vibrant balance."</p></div>`;
}

renderTestimonialsInBlog();
renderSliderTestimonials();

// --- 4. Meditation Timer Logic ---
let timerInterval;
let timeLeft = 300;
const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('startTimer');
const resetBtn = document.getElementById('resetTimer');

function updateTimerDisplay() {
    if (!timerDisplay) return;
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    timerDisplay.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

if (startBtn) {
    startBtn.addEventListener('click', () => {
        if (timerInterval) {
            clearInterval(timerInterval);
            timerInterval = null;
            startBtn.textContent = 'Start';
        } else {
            timerInterval = setInterval(() => {
                if (timeLeft > 0) {
                    timeLeft--;
                    updateTimerDisplay();
                } else {
                    clearInterval(timerInterval);
                    alert("Meditation session complete.");
                    startBtn.textContent = 'Start';
                }
            }, 1000);
            startBtn.textContent = 'Pause';
        }
    });
}

if (resetBtn) {
    resetBtn.addEventListener('click', () => {
        clearInterval(timerInterval);
        timerInterval = null;
        timeLeft = 300;
        updateTimerDisplay();
        startBtn.textContent = 'Start';
    });
}

// --- 5. Habit Tracker Logic ---
const habitInput = document.getElementById('habitInput');
const addHabitBtn = document.getElementById('addHabit');
const habitList = document.getElementById('habitList');

let habits = JSON.parse(localStorage.getItem('wellness-habits')) || [];

function saveHabits() {
    localStorage.setItem('wellness-habits', JSON.stringify(habits));
}

function renderHabits() {
    if (!habitList) return;
    habitList.innerHTML = '';
    habits.forEach((habit, index) => {
        const li = document.createElement('li');
        li.className = `habit-item ${habit.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <span>${habit.text}</span>
            <div class="habit-actions">
                <button class="btn btn-primary btn-small" onclick="window.toggleHabit(${index})">${habit.completed ? '✓' : 'Done'}</button>
                <button class="btn btn-outline btn-small" onclick="window.deleteHabit(${index})">X</button>
            </div>
        `;
        habitList.appendChild(li);
    });
}

window.toggleHabit = (index) => {
    habits[index].completed = !habits[index].completed;
    saveHabits();
    renderHabits();
};

window.deleteHabit = (index) => {
    habits.splice(index, 1);
    saveHabits();
    renderHabits();
};

if (addHabitBtn) {
    addHabitBtn.addEventListener('click', () => {
        const text = habitInput.value.trim();
        if (text) {
            habits.push({ text, completed: false });
            habitInput.value = '';
            saveHabits();
            renderHabits();
        }
    });
}

renderHabits();
