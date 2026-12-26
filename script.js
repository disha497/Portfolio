
// ========================================
// 1. MOBILE NAVIGATION
// ========================================

// Selecting HTML elements using their IDs

const menuToggle = document.getElementById("menuToggle");

const navMenu = document.getElementById("navMenu");


// When user clicks the menu button

menuToggle.addEventListener("click", function () {

    // Toggle active class on navigation menu

    navMenu.classList.toggle("active");


    // Check whether menu is currently open

    const isOpen = navMenu.classList.contains("active");


    // Change hamburger icon to close icon

    if (isOpen) {

        menuToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';

    } else {

        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';

    }


    // Update accessibility state

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// ========================================
// 2. CLOSE MENU AFTER CLICKING A LINK
// ========================================

// Select all navigation links

const navLinks = document.querySelectorAll(".nav-link");


// Loop through every navigation link

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        // Remove active class from mobile menu

        navMenu.classList.remove("active");


        // Restore hamburger icon

        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';


        // Update accessibility state

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// ========================================
// 3. ACTIVE NAVIGATION LINK
// ========================================

// Get all sections of the website

const sections = document.querySelectorAll("main section");


// Detect scrolling

window.addEventListener("scroll", function () {

    let currentSection = "";


    // Find the section currently visible near the top

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop;

        const sectionHeight = section.offsetHeight;


        if (window.scrollY >= sectionTop - 150 &&
            window.scrollY < sectionTop + sectionHeight - 150) {

            currentSection = section.getAttribute("id");

        }

    });


    // Update active navigation link

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});


// ========================================
// 4. BACK TO TOP BUTTON
// ========================================

// Select back-to-top button

const backToTop = document.getElementById("backToTop");


// Show or hide button during scrolling

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {

        // Show button

        backToTop.classList.add("show");

    } else {

        // Hide button

        backToTop.classList.remove("show");

    }

});


// ========================================
// 5. DYNAMIC COPYRIGHT YEAR
// ========================================

// Select footer year element

const currentYear = document.getElementById("currentYear");


// Get current year from JavaScript Date object

currentYear.textContent = new Date().getFullYear();


// ========================================
// 6. CONTACT FORM
// ========================================

// Select contact form

const contactForm = document.getElementById("contactForm");


// Listen for form submission

contactForm.addEventListener("submit", function (event) {

    // Prevent default form submission

    event.preventDefault();


    // Get values from input fields

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();


    // Basic empty-field validation

    if (!name || !email || !message) {

        alert("Please fill in all the fields.");

        return;

    }


    // Your email address

    const receiverEmail = "YOUR_EMAIL@gmail.com";


    // Prepare email subject

    const subject = encodeURIComponent(
        "Portfolio Contact Message from " + name
    );


    // Prepare email message

    const body = encodeURIComponent(

        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message

    );


    // Open default email application

    const mailLink =
        "mailto:" + receiverEmail +
        "?subject=" + subject +
        "&body=" + body;


    window.location.href = mailLink;


    // Display information to user

    document.getElementById("formNote").textContent =
        "Your email application should open. Please send your message from there.";

});
