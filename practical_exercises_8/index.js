const valueEl = document.getElementById("counter-value");
const incrementBtn = document.getElementById("increment-btn");
const resetBtn = document.getElementById("reset-btn");
const decrementBtn = document.getElementById("decrement-btn");

let count = 0;

function renderCounter() {
  valueEl.textContent = count;
  valueEl.classList.remove("positive", "negative");

  if (count > 0) {
    valueEl.classList.add("positive");
  } else if (count < 0) {
    valueEl.classList.add("negative");
  }
}

incrementBtn.addEventListener("click", () => {
  count += 1;
  renderCounter();
});

decrementBtn.addEventListener("click", () => {
  count -= 1;
  renderCounter();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  renderCounter();
});

renderCounter();