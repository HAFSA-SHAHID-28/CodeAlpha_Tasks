const display = document.getElementById("display");

function appendValue(value) {
  display.value += value;
}

function clearAll() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function toggleSign() {
  if (display.value === "") return;

  if (display.value.startsWith("-")) {
    display.value = display.value.slice(1);
  } else {
    display.value = "-" + display.value;
  }
}

function calculate() {
  try {
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
    setTimeout(() => display.value = "", 1200);
  }
}


// Toggle Theme
const toggleBtn = document.getElementById("toggleBtn");
document.body.classList.add("dark");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
});


// Keyboard Support
document.addEventListener("keydown", (e) => {
  if ("0123456789+-*/.%".includes(e.key)) {
    appendValue(e.key);
  }
  if (e.key === "Enter") calculate();
  if (e.key === "Backspace") deleteLast();
  if (e.key === "Escape") clearAll();
});



// Animation
gsap.from(".calculator", {
  opacity: 0,
  y: 40,
  duration: 0.9,
  ease: "power3.out"
});

