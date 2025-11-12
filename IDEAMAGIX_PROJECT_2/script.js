
// Wait until the page is fully loaded
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  const content = document.querySelector(".content");

  // Add fade-out animation
  loader.classList.add("fade-out");

  // Show main content after loader disappears
  setTimeout(() => {
    loader.style.display = "none";
    content.style.display = "block";
  }, 500); // same duration as CSS transition
});


const navbarToggle = document.querySelector('.navbar-toggle');
const navbarMenu = document.querySelector('.navbar-menu');


navbarToggle.addEventListener('click', () => {
  navbarToggle.classList.toggle('active');
  navbarMenu.classList.toggle('active');
});

var btnContainer = document.getElementById("myDIV");

// Get all buttons with class="btn" inside the container
var btns = btnContainer.getElementsByClassName("btn");

// Loop through the buttons and add the active class to the current/clicked button
for (var i = 0; i < btns.length; i++) {
  btns[i].addEventListener("click", function () {
    var current = document.getElementsByClassName("active");
    current[0].className = current[0].className.replace(" active", "");
    this.className += " active";
  });
}





// Wait until all assets load
$(document).ready(function () {
  $('.about-card-1').owlCarousel({
    loop: true,
    margin: 15,
    nav: true,
    dots: true,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    responsive: {
      0: { items: 1 },
      600: { items: 2 },
      1000: { items: 3 }
    }
  });
});

