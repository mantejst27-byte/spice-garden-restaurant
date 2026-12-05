
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});


/* MENU CATEGORY FILTER */

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        menuCards.forEach(card => {
            const category = card.dataset.category;

            if (
                selectedCategory === "all" ||
                category === selectedCategory
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
    });
});


document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});


/* WHATSAPP RESERVATION */

const restaurantWhatsApp = "91XXXXXXXXXX";
// Replace with the real restaurant's WhatsApp number
// before using this feature for a client.

document.getElementById("reservationForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const phone = document.getElementById("customerPhone").value.trim();
        const date = document.getElementById("bookingDate").value;
        const guests = document.getElementById("guestCount").value;

        if (!/^[0-9]{10}$/.test(phone)) {
            document.getElementById("formMessage").textContent =
                "Please enter a valid 10-digit phone number.";
            return;
        }

        if (!name || !date || !guests || date < localToday) {
            document.getElementById("formMessage").textContent =
                "Please check your reservation details.";
            return;
        }

        if (!/^91[0-9]{10}$/.test(restaurantWhatsApp)) {
            document.getElementById("formMessage").textContent =
                "Restaurant WhatsApp number is not configured yet.";
            return;
        }

        const message =
            `Hello Spice Garden!

I would like to request a table reservation.

Name: ${name}
Phone: ${phone}
Date: ${date}
Guests: ${guests}

Please confirm availability.`;

        const whatsappURL =
            "https://wa.me/" + restaurantWhatsApp +
            "?text=" + encodeURIComponent(message);

        window.open(whatsappURL, "_blank", "noopener,noreferrer");

        document.getElementById("formMessage").textContent =
            "WhatsApp reservation request prepared.";

        this.reset();
    });

