"use strict";

const nightColorBtn = document.getElementById("nightColorBtn");
const lightColorBtn = document.getElementById("lightColorBtn");
const body = document.body;

nightColorBtn.addEventListener("click", () => {
  body.style = "background: #121212";
});

lightColorBtn.addEventListener("click", () => {
  body.style = "background: #FFFFFF";
});

pinkColorBtn.addEventListener("click", () => {
  body.style = "background: #db93c3ff";
});

function greetings() {
  console.log("Hej med dig");
}

greetings();

function addNumbers(tal1, tal2) {
  const sum = tal1 + tal2;
  return sum;
}

const result = addNumbers(14, 49);
console.log(result);
