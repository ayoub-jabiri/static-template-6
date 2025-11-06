/* Manage Settings Box */

// Check If There is Color Option in Local Storage
let mainColors = localStorage.getItem("color_option");

if (mainColors !== null) {

    // Set Color on Root
    document.documentElement.style.setProperty("--main-color", mainColors);

    // Loop on All Colors List Items
    document.querySelectorAll(".colors-list li").forEach(element => {

        // Remove Active Class from All Colors List Items
        element.classList.remove("active")

        // Add Active Class on Element With Data-Color === Local Storage Item
        if (element.dataset.color === mainColors) {
            element.classList.add("active");
        }

    });

}

// Random Background Option
let backgroundOption = true;

// Variable to Control Background Interval
let backgroundInterval;

// Check If There is Local Storage Random Background Item
let backgroundLocalItem = localStorage.getItem("background_option");

// Check If Random Background Local Storage is not Empty
if (backgroundLocalItem !== null) {

    // Remove Active Class From All Spans
    document.querySelectorAll(".random-backgrounds span").forEach(element => {

        element.classList.remove("active");

    });

    // Check If The Clicked Button is Yes or No
    if (backgroundLocalItem === "true") {
            
        // Change Background Option to True
        backgroundOption = true;

        // Add Active Class on Yes Span
        document.querySelector(".random-backgrounds .yes").classList.add("active");

    } else {

        // Change Background Option to False
        backgroundOption = false;

        // Add Active Class on No Span
        document.querySelector(".random-backgrounds .no").classList.add("active");

    }

}

// Handle Clicking on Gear Icon
document.querySelector(".toggle-settings i").onclick = function () {

    // Toggle Spin Class on Icon
    this.classList.toggle("fa-spin");

    // Toggle Open Class on Settings Box
    document.querySelector(".settings-box").classList.toggle("open");

};

// Switch Colors
const colorsLi = document.querySelectorAll(".colors-list li");

// Loop on All Colors List Items
colorsLi.forEach(li => {

    // Click on Every List Item
    li.addEventListener("click", (e) => {

        // Set Color on Root
        document.documentElement.style.setProperty("--main-color", e.target.dataset.color);

        // Set Color in Loacl Storage
        localStorage.setItem("color_option", e.target.dataset.color);

        // Trigger Handle Active State Function
        handleActive(e);

    });

});


// Switch Random Background Option
const randomBackEl = document.querySelectorAll(".random-backgrounds span");

// Loop on All Spans
randomBackEl.forEach(span => {

    // Click on Every Span
    span.addEventListener("click", (e) => {

        // Trigger Handle Active State Function
        handleActive(e);

        // Check If The Clicked Button is Yes or No
        if (e.target.dataset.background === "yes") {
            
            // Change Background Option to True
            backgroundOption = true;

            // Call The Randomize Function
            randomizeImgs();

            // Set Random Background Option as True in Local Storage
            localStorage.setItem("background_option", true);

        } else {

            // Change Background Option to False
            backgroundOption = false;

            // Clear Random Background Interval
            clearInterval(backgroundInterval);

            // Set Random Background Option as False in Local Storage
            localStorage.setItem("background_option", false);

        }

    });

});

// Handle Show Bullets Option
// Select Bullets Options + Bullets Container
let bulletsSpan = document.querySelectorAll(".bullets-option span");
let bulletsContainer = document.querySelector(".nav-bullets");

let bulletLocalItem = localStorage.getItem("bullets_option");

if (bulletLocalItem !== null) {

    bulletsSpan.forEach((span) => {

        span.classList.remove("active");

    });

    if (bulletLocalItem === "show") {

        bulletsContainer.style.display = "block";

        document.querySelector(".bullets-option .yes").classList.add("active");

    } else {

        bulletsContainer.style.display = "none";

        document.querySelector(".bullets-option .no").classList.add("active");

    }

}

bulletsSpan.forEach((span) => {

    span.addEventListener("click", (e) => {
        
        if (span.dataset.display === "show") {

            bulletsContainer.style.display = "block";

            localStorage.setItem("bullets_option", "show");

        } else {

            bulletsContainer.style.display = "none";

            localStorage.setItem("bullets_option", "hide");

        }

        // Trigger Handle Active State Function
        handleActive(e);

    });

});

// Handle Reset Button
document.querySelector(".reset-option").onclick = function () {

    localStorage.removeItem("color_option");
    localStorage.removeItem("background_option");
    localStorage.removeItem("bullets_option");

    window.location.reload();

};

/* Handle Nav Links + Nav Bullets */

// Select All Bullets
const allBullets = document.querySelectorAll(".nav-bullets .bullet");

scrollToSomewhere(allBullets);

// Select All Bullets
const allLinks = document.querySelectorAll(".links a");

scrollToSomewhere(allLinks);

/* Randomly Changing Background Image */

// Select Landing Page Element
let landingPage = document.querySelector(".landing-page");

// Get Array Of Images
let imgsArray = ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg"];

// Randomize Images Function
function randomizeImgs() {

    if (backgroundOption === true) {

        backgroundInterval = setInterval(() => {

            // Get Random Number
            let randomNumber = Math.floor(Math.random() * imgsArray.length);
        
            // Change Background Image URL
            landingPage.style.backgroundImage = `url("../images/${imgsArray[randomNumber]}")`;
            
        }, 10000);

    }
    
}

randomizeImgs();

/* Scroll to Top */
let scrollToTopBtn = document.querySelector(".scroll-to-top");

window.addEventListener("scroll", function () {

    if (window.scrollY >= 300) {

        scrollToTopBtn.style.right = "15px";
        
    } else {
        
        scrollToTopBtn.style.right = "-50px";

    }

});

scrollToTopBtn.onclick = function () {

    window.scrollTo({

        top:0,
        
        behavior: "smooth"

    });

};

/* Toggle Menu */
let toggleBtn = document.querySelector(".toggle-menu");
let tLinks = document.querySelector(".links");

toggleBtn.onclick = function (e) {

    // Stop Propagation
    e.stopPropagation();

    // Toggle Class "menu-active" on Button
    this.classList.toggle("menu-active");
    
    // Toggle Class "open" on Links
    tLinks.classList.toggle("open");

};

// Click Anywhere Outside Menu and Toggle Button
document.addEventListener("click", (e) => {

    if (e.target !== toggleBtn && e.target !== tLinks) {
        
        // Check If Menu is Open
        if (tLinks.classList.contains("open")) {

            // Toggle Class "menu-active" on Button
            toggleBtn.classList.toggle("menu-active");
            
            // Toggle Class "open" on Links
            tLinks.classList.toggle("open");

        }

    }

});

// Stop Propagation on Menu
tLinks.onclick = function (e) {

    e.stopPropagation();

};

/* Add Our Skills Scroll Animation */
// Select Our Skills Section
let ourSkill = document.querySelector(".skills");

window.onscroll = function () {

    // Get Skills Offset Top
    let skillsOffsetTop = ourSkill.offsetTop;

    // Get Skills Outer Height
    let skillsOuterHight = ourSkill.offsetHeight;

    // Get Window Height
    let windowHeight = this.innerHeight;

    // Get Window ScrollTop
    let windowScrollTop = this.scrollY;

    // Check If Reached Skills Section
    if (windowScrollTop > (skillsOffsetTop + skillsOuterHight - windowHeight)) {

        // Select All Skills Spans
        let allSkills = document.querySelectorAll(".skill-box .skill-progress span");

        allSkills.forEach((skill) => {

            skill.style.width = skill.dataset.progress;

        });

    }

};

/* Handle Gallery Popups */
let ourGallery = document.querySelectorAll(".gallery img");

ourGallery.forEach((img) => {

    img.addEventListener("click", (e) => {

        // Create Overlay Element
        let overlay = document.createElement("div");

        // Add Class to Overlay
        overlay.className = "popup-overlay";

        // Append Overlay to The Body
        document.body.appendChild(overlay);

        // Create The Popup Box
        let popupBox = document.createElement("div");

        // Add Class to The Popup Box
        popupBox.className = "popup-box";

        // Check If There is Alt Text in The Images
        if (img.alt !== null) {

            // Create Heading
            let imgHeading = document.createElement("h3");

            // Create Text For Heading
            let imgText = document.createTextNode(img.alt);

            // Append The Text to The Heading
            imgHeading.appendChild(imgText);

            // Append The Heading to The Popup Box
            popupBox.appendChild(imgHeading);

        }

        // Create The Image
        let popupImage = document.createElement("img");

        // Set Image Source
        popupImage.src = img.src;

        // Add Image to Popup Box
        popupBox.appendChild(popupImage);

        // Append The Popup Box to the Body
        document.body.appendChild(popupBox);

        // Create The Close Span
        let closeButton = document.createElement("span");

        // Create The Close Button Text
        let closeButtonText = document.createTextNode("X");

        // Append Text to The Close Button
        closeButton.appendChild(closeButtonText);

        // Add Class to Close Button
        closeButton.className = "close-button";

        // Add Close Button to The Popup box
        popupBox.appendChild(closeButton);

    });

});

// Close Popup
document.addEventListener("click", function (e) {

    if (e.target.className === "close-button") {

        // Remove The Current Popup
        e.target.parentNode.remove();

        // Remove The Overlay
        document.querySelector(".popup-overlay").remove();

    }

});

// Scroll to Somewhere Function
function scrollToSomewhere(elements) {

    elements.forEach((element) => {
    
        element.addEventListener("click", (e) => {
    
            e.preventDefault();
    
            document.querySelector(e.target.dataset.section).scrollIntoView({
    
                behavior: "smooth"
    
            });
    
        });
    
    });

}

// Handle Active State Function
function handleActive(ev) {

    // Remove Active Class from All Children
    ev.target.parentElement.querySelectorAll(".active").forEach(element => element.classList.remove("active"));

    // Add Active Class on Current Li
    ev.target.classList.add("active");

}