# Tic-Tac-Toe — Neon Showdown

A premium, modern, responsive Tic-Tac-Toe game built with pure web technologies. It features an interactive, glowing neon-themed UI built on glassmorphic design principles and complete, robust game logic.

---

## Features

- **Modern Glassmorphic Design**: Clean UI card using CSS backdrop filters, subtle transparent borders, and deep ambient gradients.
- **Neon Theme & Glow**: Distinct neon cyan color palette for Player X and neon pink/purple for Player O, complete with subtle outer glows.
- **Micro-Animations**: Hover scaling, click compression, and pop-in animations for a responsive, interactive feel.
- **Full Game Logic**: 
  - Tracks all horizontal, vertical, and diagonal win conditions (8 combinations).
  - Handles draw detection.
  - Dynamically updates player turn indicators and winner displays.
  - Disables board clicking once the game concludes.
- **Reset Button**: One-click reset functionality that returns the game state and board visuals back to initial state.
- **Accessibility & Performance**:
  - Focus outlines using `:focus-visible` for keyboard navigation.
  - Enlarged touch targets for touch-screen devices using CSS pointer media queries.
  - Windows High Contrast / Forced Colors Mode compatibility.
  - Smooth animation performance using compositor-friendly CSS properties.

---

## File Structure

- `index.html`: Holds the game markup, layout structure, status indicators, and SVG assets.
- `style.css`: Contains CSS variables, typography imports, grid board definitions, animations, and accessibility rules.
- `script.js`: Handles game state management, turn rotation, win checking, UI updates, and board reset triggers.

---

## Getting Started

Since the game is built entirely using standard HTML, CSS, and vanilla JavaScript, it runs locally without needing any dependencies or compilation steps.

### Run Locally
To run the game, simply open the `index.html` file in any modern web browser. 

You can do this by:
1. Double-clicking the `index.html` file in your system file manager.
2. Opening a terminal in this directory and running:
   ```bash
   open index.html
   ```
3. Or running a simple local server if preferred:
   ```bash
   python3 -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.

---

## How to Play

1. Player X starts the game. Hovering over any empty cell highlights it.
2. Click on a cell to make your move. Turns alternate automatically between X (Cyan) and O (Pink).
3. The first player to get three of their symbols in a row (horizontally, vertically, or diagonally) wins!
4. If all nine cells are filled without a winner, the game results in a draw.
5. Click the **Reset Game** button at any time to clear the board and start a new match.
