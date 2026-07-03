const gridSize = document.querySelector("input");
const gridSizeText = document.querySelector(".grid-size");
const gridContainer = document.querySelector(".gridContainer");
const btnReset = document.querySelector(".reset");

gridSize.addEventListener("input", () => {
  gridSizeText.textContent = gridSize.value + " x " + gridSize.value;
  createGrid(gridSize.value);
});

// Create grid and append to container
function createGrid(size) {
  gridContainer.innerHTML = "";
  gridContainer.style.setProperty("--grid-size", size);

  for (let i = 0; i < size * size; i++) {
    const div = document.createElement("div");
    div.classList.add("square");
    gridContainer.appendChild(div);
  }
}

btnReset.addEventListener("click", () => {
  gridSize.value = 16;
  gridSizeText.textContent = gridSize.value + " x " + gridSize.value;
  createGrid(gridSize.value)
});

createGrid(gridSize.value);
