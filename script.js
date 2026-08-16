// =====================================================
// OFFER BAR
// =====================================================

var offerBar = document.getElementById("offerBar");
var offerClose = document.getElementById("offerClose");

offerClose.addEventListener("click", function () {

    offerBar.style.display = "none";

});


// =====================================================
// MOBILE SIDE NAVBAR
// =====================================================

var menuButton = document.getElementById("menuButton");
var sideNavbar = document.getElementById("sideNavbar");
var sideClose = document.getElementById("sideClose");


menuButton.addEventListener("click", function () {

    sideNavbar.classList.add("active");

});


sideClose.addEventListener("click", function () {

    sideNavbar.classList.remove("active");

});


// Close side navbar when clicking a link

var sideLinks = sideNavbar.querySelectorAll("a");

for (var i = 0; i < sideLinks.length; i++) {

    sideLinks[i].addEventListener("click", function () {

        sideNavbar.classList.remove("active");

    });

}


// =====================================================
// HERO IMAGE SLIDER
// =====================================================

var heroImage = document.getElementById("heroImage");

var heroLeft = document.getElementById("heroLeft");

var heroRight = document.getElementById("heroRight");


var heroImages = [

    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",

    "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",

    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80"

];


var currentImage = 0;


// Next image

function nextImage() {

    currentImage++;

    if (currentImage >= heroImages.length) {

        currentImage = 0;

    }

    heroImage.src = heroImages[currentImage];

}


// Previous image

function previousImage() {

    currentImage--;

    if (currentImage < 0) {

        currentImage = heroImages.length - 1;

    }

    heroImage.src = heroImages[currentImage];

}


heroRight.addEventListener("click", function () {

    nextImage();

});


heroLeft.addEventListener("click", function () {

    previousImage();

});


// Automatic slider

setInterval(function () {

    nextImage();

}, 4000);


// =====================================================
// HEART BUTTON
// =====================================================

var heartButtons = document.querySelectorAll(".heart-button");


for (var i = 0; i < heartButtons.length; i++) {

    heartButtons[i].addEventListener("click", function () {

        this.classList.toggle("active");

        var icon = this.querySelector("i");

        if (this.classList.contains("active")) {

            icon.classList.remove("fa-regular");

            icon.classList.add("fa-solid");

        }

        else {

            icon.classList.remove("fa-solid");

            icon.classList.add("fa-regular");

        }

    });

}


// =====================================================
// NEWSLETTER
// =====================================================

var subscribeButton =
    document.getElementById("subscribeButton");

var emailInput =
    document.getElementById("emailInput");

var newsletterMessage =
    document.getElementById("newsletterMessage");


subscribeButton.addEventListener("click", function () {

    var email = emailInput.value.trim();


    if (email === "") {

        newsletterMessage.innerHTML =
            "Please enter your email address.";

        return;

    }


    if (!email.includes("@")) {

        newsletterMessage.innerHTML =
            "Please enter a valid email address.";

        return;

    }


    newsletterMessage.innerHTML =
        "Thank you for subscribing!";


    emailInput.value = "";

});


// =====================================================
// SHOP NOW BUTTONS
// =====================================================

var shopButtons =
    document.querySelectorAll(".shop-button");


for (var i = 0; i < shopButtons.length; i++) {

    shopButtons[i].addEventListener("click", function () {

        document
            .getElementById("new-arrivals")
            .scrollIntoView({
                behavior: "smooth"
            });

    });

}


// =====================================================
// COLLECTION BUTTONS
// =====================================================

var collectionButtons =
    document.querySelectorAll(".collection-overlay button");


for (var i = 0; i < collectionButtons.length; i++) {

    collectionButtons[i].addEventListener("click", function () {

        document
            .getElementById("new-arrivals")
            .scrollIntoView({
                behavior: "smooth"
            });

    });

}