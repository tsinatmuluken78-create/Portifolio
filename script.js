// --- 1. TYPEWRITER ANIMATION EFFECT ---
const textElement = document.getElementById("typewriter");
const professions = ["Web Developer", "Database Administrator", "Tech Student"];
let professionIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeAnimation() {
    const currentProfession = professions[professionIndex];
    
    if (isDeleting) {
        // Remove characters
        textElement.textContent = currentProfession.substring(0, charIndex - 1);
        charIndex--;
    } else {
        // Add characters
        textElement.textContent = currentProfession.substring(0, charIndex + 1);
        charIndex++;
    }

    // Set pacing speeds
    let typingSpeed = isDeleting ? 50 : 120;

    // Logic toggles for transition states
    if (!isDeleting && charIndex === currentProfession.length) {
        typingSpeed = 2000; // Wait at full word
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        professionIndex = (professionIndex + 1) % professions.length; // Loop back
        typingSpeed = 500; // Delay before starting next word
    }

    setTimeout(typeAnimation, typingSpeed);
}

// Start the animation once page finishes loading
document.addEventListener("DOMContentLoaded", () => {
    typeAnimation();
});


// --- 2. LIGHT / DARK THEME TOGGLE LOGIC ---
const themeToggleBtn = document.getElementById("theme-toggle");

themeToggleBtn.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    
    if (currentTheme === "dark") {
        document.documentElement.setAttribute("data-theme", "light");
        themeToggleBtn.textContent = "🌙";
    } else {
        document.documentElement.setAttribute("data-theme", "dark");
        themeToggleBtn.textContent = "☀️";
    }
});


// --- 3. CONTACT FORM INTERACTIVE HANDLER ---
const contactForm = document.getElementById("portfolio-form");
const formFeedback = document.getElementById("form-feedback");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault(); // Stop page from refreshing
    
    // Simulate data submission success
    formFeedback.style.color = "var(--accent-green)";
    formFeedback.textContent = "Thank you, Tsenat will get back to you shortly!";
    
    contactForm.reset(); // Wipe fields clean
    
    // Clear success banner after 4 seconds
    setTimeout(() => {
        formFeedback.textContent = "";
    }, 4000);
});