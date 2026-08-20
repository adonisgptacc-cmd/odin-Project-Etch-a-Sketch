import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  applyDrawingEffect,
  createGrid,
  initializeEtchASketch,
  parseGridSize,
} from '../script.js';

function renderAppShell() {
  document.body.innerHTML = `
    <button id="resize-button" type="button">New grid</button>
    <button id="clear-button" type="button">Clear</button>
    <span id="grid-size">16 × 16</span>
    <div id="grid" class="grid"></div>
  `;
}

describe('parseGridSize', () => {
  it.each([
    ['1', 1],
    ['64', 64],
    [' 100 ', 100],
  ])('accepts an integer from 1 to 100', (input, expected) => {
    expect(parseGridSize(input)).toBe(expected);
  });

  it.each([null, '', '0', '101', '2.5', 'sixteen'])('rejects %s', (input) => {
    expect(parseGridSize(input)).toBeNull();
  });
});

describe('createGrid', () => {
  beforeEach(renderAppShell);

  it('creates a 16 by 16 grid from JavaScript', () => {
    const grid = document.querySelector('#grid');

    createGrid(grid, 16);

    expect(grid.children).toHaveLength(256);
    expect(grid.style.getPropertyValue('--grid-size')).toBe('16');
    expect(grid.firstElementChild.classList.contains('grid__cell')).toBe(true);
  });

  it('replaces the existing cells while keeping the same container', () => {
    const grid = document.querySelector('#grid');
    createGrid(grid, 16);

    createGrid(grid, 4);

    expect(grid.children).toHaveLength(16);
    expect(document.querySelector('#grid')).toBe(grid);
  });
});

describe('applyDrawingEffect', () => {
  it('uses a random RGB color and darkens a cell by ten percent each time', () => {
    const cell = document.createElement('div');
    vi.spyOn(Math, 'random').mockReturnValue(1);

    applyDrawingEffect(cell);
    expect(cell.dataset.darkness).toBe('1');
    expect(cell.style.backgroundColor).toBe('rgb(230, 230, 230)');

    for (let interaction = 0; interaction < 9; interaction += 1) {
      applyDrawingEffect(cell);
    }

    expect(cell.dataset.darkness).toBe('10');
    expect(cell.style.backgroundColor).toBe('rgb(0, 0, 0)');
  });
});

describe('initializeEtchASketch', () => {
  beforeEach(renderAppShell);

  it('starts with 256 cells and draws when a pointer enters a cell', () => {
    initializeEtchASketch();
    const firstCell = document.querySelector('.grid__cell');

    firstCell.dispatchEvent(new Event('pointerover', { bubbles: true }));

    expect(document.querySelectorAll('.grid__cell')).toHaveLength(256);
    expect(firstCell.dataset.darkness).toBe('1');
  });

  it('accepts a valid prompt response and creates the requested grid', () => {
    vi.spyOn(window, 'prompt').mockReturnValue('64');
    initializeEtchASketch();

    document.querySelector('#resize-button').click();

    expect(document.querySelectorAll('.grid__cell')).toHaveLength(4096);
    expect(document.querySelector('#grid-size').textContent).toBe('64 × 64');
  });

  it('keeps the current grid and explains invalid prompt input', () => {
    vi.spyOn(window, 'prompt').mockReturnValue('101');
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    initializeEtchASketch();

    document.querySelector('#resize-button').click();

    expect(document.querySelectorAll('.grid__cell')).toHaveLength(256);
    expect(alertSpy).toHaveBeenCalledWith('Please enter a whole number from 1 to 100.');
  });

  it('clears all drawing without changing the grid size', () => {
    initializeEtchASketch();
    const firstCell = document.querySelector('.grid__cell');
    applyDrawingEffect(firstCell);

    document.querySelector('#clear-button').click();

    expect(document.querySelectorAll('.grid__cell')).toHaveLength(256);
    expect(firstCell.style.backgroundColor).toBe('');
    expect(firstCell.dataset.darkness).toBeUndefined();
  });
});
