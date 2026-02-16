// Donation Progress Simulation
function donate() {
    let bar = document.getElementById("progress");
    let width = 0;

    let interval = setInterval(() => {
        if (width >= 70) {
            clearInterval(interval);
        } else {
            width++;
            bar.style.width = width + "%";
            bar.innerHTML = width + "%";
        }
    }, 30);
}

// Impact Counter Animation
function animateCount(id, target) {
    let count = 0;
    let element = document.getElementById(id);

    let interval = setInterval(() => {
        if (count >= target) {
            clearInterval(interval);
        } else {
            count++;
            element.innerHTML = count;
        }
    }, 20);
}

// Call animation when page loads
window.onload = function() {
    if (document.getElementById("donations")) {
        animateCount("donations", 500);
        animateCount("volunteers", 120);
        animateCount("projects", 35);
    }
};

// Testimonials Carousel
let index = 0;
function nextTestimonial() {
    let testimonials = document.getElementsByClassName("testimonial");
    for (let i = 0; i < testimonials.length; i++) {
        testimonials[i].style.display = "none";
    }
    index++;
    if (index > testimonials.length) { index = 1; }
    testimonials[index - 1].style.display = "block";
}

setInterval(nextTestimonial, 3000);
