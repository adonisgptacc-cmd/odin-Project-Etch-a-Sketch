const GRID_SIZE_PX = 600;
const DEFAULT_SQUARES_PER_SIDE = 16;
const MAX_SQUARES_PER_SIDE = 100;
const DARKEN_STEP = 0.1;

const gridContainer = document.getElementById('grid-container');
const newGridBtn = document.getElementById('new-grid-btn');

function randomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

function handleHover(e) {
  const square = e.currentTarget;
  let hits = Number(square.dataset.hits) || 0;

  if (hits === 0) {
    square.style.backgroundColor = randomColor();
  }

  hits += 1;
  square.dataset.hits = hits;
  square.style.opacity = Math.min(hits * DARKEN_STEP, 1);
}

function createGrid(squaresPerSide) {
  const squareSize = GRID_SIZE_PX / squaresPerSide;

  for (let i = 0; i < squaresPerSide * squaresPerSide; i++) {
    const square = document.createElement('div');
    square.classList.add('grid-square');
    square.style.width = `${squareSize}px`;
    square.style.height = `${squareSize}px`;
    square.addEventListener('mouseover', handleHover);
    gridContainer.appendChild(square);
  }
}

function clearGrid() {
  gridContainer.replaceChildren();
}

function promptNewGrid() {
  const input = prompt(
    `Number of squares per side (max ${MAX_SQUARES_PER_SIDE}):`,
    DEFAULT_SQUARES_PER_SIDE
  );

  if (input === null) return;

  const size = Math.floor(Number(input));

  if (!Number.isInteger(size) || size < 1 || size > MAX_SQUARES_PER_SIDE) {
    alert(`Please enter a whole number between 1 and ${MAX_SQUARES_PER_SIDE}.`);
    return;
  }

  clearGrid();
  createGrid(size);
}

newGridBtn.addEventListener('click', promptNewGrid);

createGrid(DEFAULT_SQUARES_PER_SIDE);
