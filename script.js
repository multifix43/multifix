
/* =========================================
   MULTIFIX SETTINGS
   Change your images, social links and booking
   settings from this section.
========================================= */

// 1. GOOGLE SHEET BOOKING CONNECTION
const SHEET_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbzYfF1e3o3qbvl66N9PaxfAmL9d3tuSHVYOvuilDxSvTCfBb3dUdH0GhO_ZBVs-mUtq/exec"; // Paste Google Apps Script URL here

// 2. WHATSAPP NUMBER (India, without +)
const WHATSAPP_NUMBER = "918653728937";

// 3. IMAGE LINKS (Google Drive or direct image URL)
const IMAGE_LINKS = {
  LOGO: "",
  BANNER_1: "",
  BANNER_2: "",
  BANNER_3: "",

  SERVICE_AC: "",
  SERVICE_AC_FOAM: "",
  SERVICE_FRIDGE: "",
  SERVICE_WASHING_MACHINE: "",
  SERVICE_WATER_PURIFIER: "",
  SERVICE_VISITING: "",

  HERO_TECHNICIAN: "",
  HERO_STORE: "",

  PRODUCT_AC: "",
  PRODUCT_FRIDGE: "",
  PRODUCT_WASHER: "",
  PRODUCT_GEYSER: "",

  SCRAP_IMAGE_1: "",
  SCRAP_IMAGE_2: ""
};

// 4. SOCIAL LINKS
const SOCIAL_LINKS = {
  WHATSAPP: "https://wa.me/918653728937",
  YOUTUBE: "",
  INSTAGRAM: "",
  FACEBOOK: ""
};

// 5. FEEDBACK SLIDES
const FEEDBACKS = [
  "Quality service and a better experience for your home.",
  "Our goal is reliable service and customer satisfaction.",
  "MultiFix — appliance solutions made easier."
];


/* =========================================
   IMAGE HELPERS
========================================= */

function convertDriveImage(url) {
  if (!url) return "";

  url = url.trim();

  const match =
    url.match(/\/file\/d\/([^/]+)/) ||
    url.match(/[?&]id=([^&]+)/);

  if (match) {
    return "https://drive.google.com/uc?export=view&id=" + match[1];
  }

  return url;
}

function applyImages() {
  document.querySelectorAll("[data-image]").forEach(img => {
    const key = img.dataset.image;
    const custom = IMAGE_LINKS[key];

    if (custom && custom.trim()) {
      img.src = convertDriveImage(custom);
    }
  });

  if (IMAGE_LINKS.LOGO) {
    const logo = document.getElementById("logo");
    if (logo) {
      logo.innerHTML = `
        <img src="${convertDriveImage(IMAGE_LINKS.LOGO)}"
             alt="MultiFix Logo"
             style="height:42px;width:auto;object-fit:contain">
      `;
    }
  }
}


/* =========================================
   SOCIAL MEDIA LINKS
========================================= */

function applySocialLinks() {
  const socialMap = {
    socialWhatsapp: SOCIAL_LINKS.WHATSAPP,
    socialYoutube: SOCIAL_LINKS.YOUTUBE,
    socialInstagram: SOCIAL_LINKS.INSTAGRAM,
    socialFacebook: SOCIAL_LINKS.FACEBOOK,
    floatingWhatsapp: SOCIAL_LINKS.WHATSAPP
  };

  Object.entries(socialMap).forEach(([id, url]) => {
    const element = document.getElementById(id);
    if (!element) return;

    if (url && url.trim()) {
      element.href = url;
      element.target = "_blank";
      element.rel = "noopener noreferrer";
      element.style.display = "inline-flex";
    } else {
      element.style.display = "none";
    }
  });
}


/* =========================================
   MOBILE MENU
========================================= */

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });
}


/* =========================================
   HERO SLIDER (3 SECOND)
========================================= */

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll("#slideDots .dot");
let currentSlide = 0;
let sliderTimer;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });

  currentSlide = index;
}

function startSlider() {
  clearInterval(sliderTimer);

  sliderTimer = setInterval(() => {
    if (!slides.length) return;
    showSlide((currentSlide + 1) % slides.length);
  }, 3000);
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showSlide(index);
    startSlider();
  });
});

if (slides.length) startSlider();


/* =========================================
   FEEDBACK ROTATION
========================================= */

const feedbackText = document.getElementById("feedbackText");
const feedbackDots = document.getElementById("feedbackDots");

let feedbackIndex = 0;
let feedbackTimer;

function showFeedback(index) {
  feedbackIndex = index;

  if (feedbackText) {
    feedbackText.textContent = FEEDBACKS[index];
  }

  if (feedbackDots) {
    feedbackDots.innerHTML = FEEDBACKS.map((_, i) =>
      `<button class="${i === index ? "active" : ""}" aria-label="Feedback ${i + 1}"></button>`
    ).join("");

    feedbackDots.querySelectorAll("button").forEach((dot, i) => {
      dot.addEventListener("click", () => {
        showFeedback(i);
        startFeedback();
      });
    });
  }
}

function startFeedback() {
  clearInterval(feedbackTimer);

  feedbackTimer = setInterval(() => {
    showFeedback((feedbackIndex + 1) % FEEDBACKS.length);
  }, 4000);
}

if (FEEDBACKS.length) {
  showFeedback(0);
  startFeedback();
}




    
   
/* =========================================
   MULTIFIX WHATSAPP BOOKING
========================================= */

function openWhatsAppBooking(serviceName, details = "") {

  const message =
    "MULTIFIX SERVICE BOOKING\n\n" +
    "Service: " + serviceName + "\n" +
    (details ? "Details: " + details + "\n" : "") +
    "\nPlease contact me for booking.";

  const url =
    "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
}


/* SERVICE BOOK BUTTONS */

document.querySelectorAll(".book-btn").forEach(button => {

  button.addEventListener("click", () => {

    openWhatsAppBooking(
      button.dataset.service || "Service Booking"
    );

  });

});


/* APPLIANCE CATEGORY BOOKING */

document.querySelectorAll("[data-category]").forEach(card => {

  card.addEventListener("click", event => {

    event.preventDefault();

    openWhatsAppBooking(card.dataset.category);

  });

});


/* PRODUCT ENQUIRY */

document.querySelectorAll("[data-product]").forEach(link => {

  link.addEventListener("click", event => {

    event.preventDefault();

    openWhatsAppBooking(
      "Product Purchase",
      link.dataset.product
    );

  });

});



/* =========================================
   BOOKING FORM
   Google Sheets + WhatsApp
========================================= */

const bookingForm = document.getElementById("bookingForm");
const submitBtn = document.getElementById("submitBtn");
const formNote = document.getElementById("formNote");

bookingForm.addEventListener("submit", async function(event) {
  event.preventDefault();



  
const booking = {
  name: document.getElementById("name").value.trim(),
  phone: document.getElementById("phone").value.trim(),
  pincode: document.getElementById("pincode").value.trim(),
  address: document.getElementById("address").value.trim(),
  service: document.getElementById("service").value,
  date: document.getElementById("date").value,
  message: document.getElementById("message").value.trim(),
  issue: document.getElementById("message").value.trim(),
  remarks: ""
};


  



  if (!/^[0-9]{10}$/.test(booking.phone)) {
    alert("Please enter a valid 10-digit mobile number.");
    return;
  }

  const originalText = submitBtn.innerHTML;
  submitBtn.disabled = true;
  submitBtn.innerHTML = "Submitting...";

  // Google Sheet connection
  if (SHEET_WEB_APP_URL.trim()) {
    try {
      await fetch(SHEET_WEB_APP_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(booking)
      });
    } catch (error) {
      console.error("Sheet error:", error);
    }
  }

  // Prepare WhatsApp booking message
  const whatsappMessage =
    "MULTIFIX SERVICE BOOKING\n\n" +
    "Name: " + booking.name + "\n" +
    "Phone: " + booking.phone + "\n" +
    "Service: " + booking.service + "\n" +
    "Date: " + (booking.date || "Not specified") + "\n" +
    "Address: " + booking.address + "\n" +
    "Details: " + (booking.message || "None");

  const whatsappURL =
    "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(whatsappMessage);

  if (formNote) {
    formNote.textContent = "Booking details prepared. Opening WhatsApp...";
  }

  submitBtn.disabled = false;
  submitBtn.innerHTML = originalText;

  // Open WhatsApp
  window.open(whatsappURL, "_blank");

  bookingForm.reset();
});


/* =========================================
   DATE - PREVENT PAST DATES
========================================= */

const dateInput = document.getElementById("date");

if (dateInput) {
  const today = new Date();
  const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];

  dateInput.min = localDate;
}


/* =========================================
   FOOTER YEAR
========================================= */

document.getElementById("year").textContent = new Date().getFullYear();


/* =========================================
   START WEBSITE
========================================= */

applyImages();
applySocialLinks();
