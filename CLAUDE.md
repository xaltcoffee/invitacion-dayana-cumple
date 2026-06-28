# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands
This project is a simple frontend application with no build step. To run and test the game:
- Open `index.html` directly in any modern web browser.
- Use browser developer tools (F12) to debug `game.js`.

## Architecture Overview
The project is a Flappy Bird remake implemented using HTML5 Canvas and vanilla JavaScript.

### High-Level Structure
- `index.html`: The entry point, containing the `<canvas>` element and linking to CSS and JS.
- `style.css`: Basic styles for the canvas and page layout.
- `game.js`: Contains the entire game logic, including:
    - **State Management**: A `state` object tracking current game phase (`getReady`, `Play`, `gameOver`).
    - **Game Loop**: Driven by `setInterval(gameLoop, 20)`, which updates and draws the scene every 20ms.
    - **Entities**:
        - `bird`: Manages physics (gravity, thrust), animation, and collisions.
        - `pipe`: Manages the generation and movement of obstacle pipes.
        - `gnd`: Handles the scrolling ground background.
        - `bg`: Handles the static background image.
        - `UI`: Manages the "Get Ready" and "Game Over" screens, as well as score rendering.
    - **Assets**: Loads images from `img/` and sound effects from `sfx/`.
    - **Persistence**: Uses `localStorage` to store and retrieve the player's high score.

### Key Logic Points
- **Physics**: The bird's vertical movement is governed by `gravity` and `thrust` (applied during `flap()`).
- **Collisions**: The `bird.collisioned()` method checks for intersections between the bird and the pipe boundaries.
- **Input**: The game responds to `click` events on the canvas and specific key presses (Space, W, Up Arrow).
