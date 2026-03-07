const content = document.querySelector(".content");
let squares = document.querySelectorAll(".square");
let containers = document.querySelectorAll(".container");
const button = document.querySelector(".newGrid");

button.addEventListener("click", () => {
  newGrid(handleInput(prompt("Input new grid size (0 - 100)", 25)));
});

createGrid();


function createGrid(max = 16) {
  for (let i = 0; i < max; i++) {
    const squareContainer = document.createElement("div");

    for (let j = 0; j < max; j++) {
      const square = document.createElement("div");
      square.setAttribute("class", "square");
      squareContainer.appendChild(square);
    }

    squareContainer.setAttribute("class", "container");
    content.appendChild(squareContainer);
  }
  updateSelectors();
  createSquareListener();
}

function handleInput(num) { //Converts invalid inputs into a valid number
  if (num === null || num === "" || Number.isNaN(Number(num))) {
    alert("Please input a number (0 - 100)");
    return 0;
  }

  if (num > 100) {
    alert("Limit is 100");
    return 100;
  } else if (num < 0) {
    alert("Minimum is 0");
    return 0;
  }

  return num;
}

function newGrid(num) { //Creates new grid from input after clicking button
    if (num !== 0){
        deleteGrid();
    }

    createGrid(num);
}

function deleteGrid() {
  containers.forEach((container) => {
    document.querySelector(".content").removeChild(container);
  });
}

function resetGrid() {
  squares.forEach((square) => {
    square.style.backgroundColor = "";
  });
}

function updateSelectors() {
  squares = document.querySelectorAll(".square");
  containers = document.querySelectorAll(".container");
}

function createSquareListener() {
  squares.forEach((square) => {
    square.addEventListener("mouseover", () => {
      square.style.backgroundColor = randomRGB();
      incrementOpacity(square);
    });
  });
}

function incrementOpacity(element) {
  if (+element.style.opacity < 1) {
    element.style.opacity = +element.style.opacity + 0.1;
  }
}

function randomNum(){
    return Math.floor(Math.random() * 256);
}

function randomRGB(){
    return `rgb(${randomNum()},${randomNum()},${randomNum()})`;
}
