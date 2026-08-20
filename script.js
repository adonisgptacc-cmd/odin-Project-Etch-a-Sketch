const DEFAULT_GRID_SIZE = 16;
const MIN_GRID_SIZE = 1;
const MAX_GRID_SIZE = 100;
const MAX_DARKNESS_LEVEL = 10;

export function parseGridSize(input) {
  if (typeof input !== 'string' || input.trim() === '') {
    return null;
  }

  const parsedSize = Number(input.trim());
  const isValidSize =
    Number.isInteger(parsedSize) && parsedSize >= MIN_GRID_SIZE && parsedSize <= MAX_GRID_SIZE;

  return isValidSize ? parsedSize : null;
}

function createCell() {
  const cell = document.createElement('div');
  cell.className = 'grid__cell';
  cell.setAttribute('aria-hidden', 'true');
  return cell;
}

export function createGrid(gridElement, size) {
  const cellCount = size * size;
  const cells = Array.from({ length: cellCount }, createCell);
  const fragment = document.createDocumentFragment();
  fragment.append(...cells);

  gridElement.style.setProperty('--grid-size', String(size));
  gridElement.setAttribute('aria-label', `Interactive ${size} by ${size} drawing grid`);
  gridElement.replaceChildren(fragment);
}

function getRandomChannel() {
  return Math.floor(Math.random() * 256);
}

export function applyDrawingEffect(cell) {
  const currentLevel = Number(cell.dataset.darkness ?? 0);
  const nextLevel = Math.min(currentLevel + 1, MAX_DARKNESS_LEVEL);
  const brightness = 1 - nextLevel / MAX_DARKNESS_LEVEL;
  const colorChannels = [getRandomChannel(), getRandomChannel(), getRandomChannel()];
  const darkenedChannels = colorChannels.map((channel) => Math.round(channel * brightness));

  cell.dataset.darkness = String(nextLevel);
  cell.style.backgroundColor = `rgb(${darkenedChannels.join(', ')})`;
}

function clearDrawing(gridElement) {
  for (const cell of gridElement.children) {
    cell.style.removeProperty('background-color');
    delete cell.dataset.darkness;
  }
}

function getRequiredElement(selector) {
  const element = document.querySelector(selector);

  if (!element) {
    throw new Error(`Required element not found: ${selector}`);
  }

  return element;
}

export function initializeEtchASketch() {
  const gridElement = getRequiredElement('#grid');
  const resizeButton = getRequiredElement('#resize-button');
  const clearButton = getRequiredElement('#clear-button');
  const gridSizeLabel = getRequiredElement('#grid-size');

  const rebuildGrid = (size) => {
    createGrid(gridElement, size);
    gridSizeLabel.textContent = `${size} × ${size}`;
  };

  gridElement.addEventListener('pointerover', (event) => {
    const cell = event.target.closest('.grid__cell');

    if (cell && gridElement.contains(cell)) {
      applyDrawingEffect(cell);
    }
  });

  resizeButton.addEventListener('click', () => {
    const response = window.prompt('How many squares per side? Enter a whole number from 1 to 100.');

    if (response === null) {
      return;
    }

    const requestedSize = parseGridSize(response);

    if (requestedSize === null) {
      window.alert('Please enter a whole number from 1 to 100.');
      return;
    }

    rebuildGrid(requestedSize);
  });

  clearButton.addEventListener('click', () => clearDrawing(gridElement));
  rebuildGrid(DEFAULT_GRID_SIZE);
}

if (document.querySelector('#grid')) {
  initializeEtchASketch();
}
