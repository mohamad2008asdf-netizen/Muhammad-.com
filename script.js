// Define data at the beginning
const contactInfo = {
    "whatsapp": "0932948180",
    "instagram": "m_x6ms",
    "email": "mohamad2008asdf@gmail.com"
};

const programmingLanguages = [
    { "id": 1, "name": "HTML", "icon": "fab fa-html5", "color": "red" },
    { "id": 2, "name": "CSS", "icon": "fab fa-css3-alt", "color": "blue" },
    { "id": 3, "name": "JavaScript", "icon": "fab fa-js-square", "color": "yellow" },
    { "id": 4, "name": "C++", "icon": "fas fa-code", "color": "purple" }
];

// Mobile menu toggle
document.getElementById("mobile-menu-btn").addEventListener("click", function() {
    const menu = document.getElementById("mobile-menu");
    menu.classList.toggle("hidden");
    this.innerHTML = menu.classList.contains("hidden") ? 
        "<i class=\"fas fa-bars\"></i>" : 
        "<i class=\"fas fa-times\"></i>";
});

// Smooth scrolling for navigation links
document.querySelectorAll("a[href^=\"#\"]").forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute("href");
        if (targetId === "#") return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // Close mobile menu if open
            const mobileMenu = document.getElementById("mobile-menu");
            const menuBtn = document.getElementById("mobile-menu-btn");
            if (!mobileMenu.classList.contains("hidden")) {
                mobileMenu.classList.add("hidden");
                menuBtn.innerHTML = "<i class=\"fas fa-bars\"></i>";
            }
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: "smooth"
            });
        }
    });
});

// Contact form handling
document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();
    
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
    const formMessage = document.getElementById("form-message");
    
    // Simple validation
    if (!name || !email || !message) {
        formMessage.textContent = "يرجى ملء جميع الحقول المطلوبة";
        formMessage.className = "mt-4 p-3 rounded-lg bg-red-100 text-red-700";
        formMessage.classList.remove("hidden");
        return;
    }
    
    // Simulate form submission
    formMessage.textContent = "شكراً " + name + "! تم استلام رسالتك وسأرد عليك قريباً على " + email;
    formMessage.className = "mt-4 p-3 rounded-lg bg-green-100 text-green-700";
    formMessage.classList.remove("hidden");
    
    // Reset form
    this.reset();
    
    // Hide message after 5 seconds
    setTimeout(() => {
        formMessage.classList.add("hidden");
    }, 5000);
});

// Add hover effect to all cards
document.querySelectorAll(".card-hover").forEach(card => {
    card.addEventListener("mouseenter", function() {
        this.style.transition = "all 0.3s ease";
    });
});

// Initialize page
document.addEventListener("DOMContentLoaded", function() {
    console.log("موقع محمد المحيميد - مبرمج طموح");
    console.log("التواصل: " + contactInfo.whatsapp);
});