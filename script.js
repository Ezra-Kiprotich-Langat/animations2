// Global scope variable
let globalCounter = 0;

//    Part 2: Functions
// Function with parameters + return
function addNumbers(a, b) {
  return a + b;
}

// Function demonstrating local vs global scope
function increaseCounter(step) {
  let localCounter = step; // local variable
  globalCounter += localCounter;
  return globalCounter;
}

// Function to toggle animation on a box
function toggleAnimation(elementId, className) {
  const element = document.getElementById(elementId);
  element.classList.toggle(className);
}


//    Part 3: Combining CSS + JS

document.getElementById("animateBoxBtn").addEventListener("click", () => {
  toggleAnimation("box", "animate");

  // Example of using functions
  console.log("5 + 10 =", addNumbers(5, 10));
  console.log("Counter:", increaseCounter(2));
});

// Modal controls
const modal = document.getElementById("modal");
document.getElementById("openModalBtn").addEventListener("click", () => {
  modal.classList.add("show");
});

document.getElementById("closeModalBtn").addEventListener("click", () => {
  modal.classList.remove("show");
});
