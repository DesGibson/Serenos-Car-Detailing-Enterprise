let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
}

function dislChange() {
    var x = document.getElementById("displayl");
    if (x.className === "displayl") {
        x.className += " small";
    }
    else {
        x.className = "displayl"
    }
}

function disrChange() {
    var x = document.getElementById("displayr");
    if (x.className === "displayr") {
        x.className += " small";
    }
    else {
        x.className = "displayr"
    }
}

function poemChange() {
    var x = document.getElementById("explan");
    if (x.idName === "explan") {
        x.idName += " small";
    }
    else {
        x.idName = "explan"
    }
}

function showChange() {
    var x = document.getElementById("show");
    if (x.idName === "show") {
        x.idName += " small";
    }
    else {
        x.idName = "show"
    }
}
