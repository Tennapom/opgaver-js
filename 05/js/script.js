"use strict";

const changeImgBtn = document.getElementById("changeImage");
const getImage = document.getElementById("imagePlaceholder");

changeImgBtn.addEventListener("click", function () {
  if (this.textContent == "Før") {
    getImage.src = "img/cat2.jpeg";
    this.textContent = "Efter";
  } else {
    getImage.src = "img/cat1.jpeg";
    this.textContent = "Før";
  }
});
