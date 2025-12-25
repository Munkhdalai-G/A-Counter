const decrease = document.getElementById("decrease");
const reset = document.getElementById("reset");
const increase = document.getElementById("decrease");
const respond = document.getElementById("respond");

let count = 0;

function plus() {
  count++;
  respond.textContent = count;
}

function minus() {
  count--;
  respond.textContent = count;
}

function res() {
  count = 0;
  respond.textContent = count;
}
