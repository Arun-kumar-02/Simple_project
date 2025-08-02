// Heading text
const cal = document.getElementById("demo");


// Create calculator container
const container = document.createElement("div");
container.id = "calculator-container";
document.body.appendChild(container);

// Create calculator box
const calcBox = document.createElement("div");
calcBox.id = "calc-box";
container.appendChild(calcBox);

// Create display
const display = document.createElement("input");
display.type = "text";
display.readOnly = true;
display.id = "calc-display";
calcBox.appendChild(display);

// Button layout
const buttons = [
  ["😊", "C", "%", "/"],
  ["7", "8", "9", "*"],
  ["4", "5", "6", "-"],
  ["1", "2", "3", "+"],
  ["00", "0", ".", "="]
];

// Create buttons
buttons.forEach(row => {
  const rowDiv = document.createElement("div");
  rowDiv.classList.add("calc-row");

  row.forEach(btn => {
    const button = document.createElement("button");
    button.innerText = btn;
    button.classList.add("calc-btn");

    // Hover effects
    button.addEventListener("mouseover", () => {
      button.style.backgroundColor = "green";
      button.style.transform = "scale(1.1)";
    });

    button.addEventListener("mouseout", () => {
      button.style.backgroundColor = "#2f80ed";
      button.style.transform = "scale(1)";
    });

    // Click functionality
    button.addEventListener("click", () => {
      if (btn === "C") {
        display.value = "";
      } else if (btn === "=") {
        try {
          display.value = eval(display.value);
        } catch {
          display.value = "Error";
        }
      } else {
        display.value += btn;
      }
    });

    rowDiv.appendChild(button);
  });

  calcBox.appendChild(rowDiv);
});
