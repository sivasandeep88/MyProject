
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

// BOOKING FORM

const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

const travelDate = document.getElementById("travelDate");

// Prevent selecting past dates
const today = new Date();
const localDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

travelDate.min = localDate;

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!bookingForm.reportValidity()) return;

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const destination = document.getElementById("destination").value;
    const date = travelDate.value;
    const travelers = document.getElementById("travelers").value;

    const message = `
Hello TravelVista!

I would like to enquire about a trip.

Name: ${name}
Email: ${email}
Destination: ${destination}
Travel Date: ${date}
Travelers: ${travelers}
    `;

    // Open WhatsApp with the booking enquiry.
    // Replace this number with your actual WhatsApp business number.
    const whatsappNumber = "919876543210";

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    formMessage.textContent = "Opening WhatsApp to send your enquiry...";

    window.open(whatsappURL, "_blank");
});

// SIMPLE SCROLL REVEAL

const revealElements = document.querySelectorAll(
    ".destination-card, .package-card, .feature, .experience-content"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });
}
