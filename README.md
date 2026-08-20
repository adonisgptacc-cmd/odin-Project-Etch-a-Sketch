# Etch-a-Sketch

A browser sketchpad built for [The Odin Project](https://www.theodinproject.com/lessons/foundations-etch-a-sketch). The drawing board is generated entirely with JavaScript and laid out with Flexbox.

## Features

- 16 × 16 starting board
- Custom board sizes from 1 × 1 through 100 × 100
- A fresh random RGB color on every pointer interaction
- Progressive 10-step darkening until a cell becomes black
- Clear control that preserves the current board size
- Responsive, accessible controls and a fixed square drawing area

## Run locally

```bash
npm install
npm run start
```

## Verify

```bash
npm test
npm run test:coverage
npm run lint
npm run build
npm run test:e2e
```
