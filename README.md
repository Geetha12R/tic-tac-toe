# Tic Tac Toe – React

A simple two-player Tic Tac Toe game built with **React**.
The project demonstrates core React concepts such as **state management, component composition, hooks, and event handling** while implementing the classic game logic.

## Features

* Two-player gameplay
* Turn-based state management
* Move history / activity log
* Winner and draw detection
* Reusable component structure
* Clean and predictable state updates using React Hooks

## Tech Stack

* React
* JavaScript (ES6+)
* CSS
* React Hooks (`useState`)

## Project Overview

The application simulates a two-player Tic Tac Toe game where players take turns placing their marks on a 3×3 grid.

The project focuses on demonstrating how **React state and hooks can be used to manage game flow, player turns, and UI updates** in a predictable way.

### State Management

The application uses React's `useState` hook to manage:

* The **current player turn**
* The **game board state**
* The **game log/history**
* The **game result (winner or draw)**

State updates trigger UI re-renders, ensuring the interface always reflects the latest game state.

### Turn Handling

Player turns alternate automatically after each move.
The active player is derived from the current game state, preventing invalid moves such as overwriting existing cells.

### Move Logging

Each move is recorded in a **game log**, showing:

* Which player made the move
* Which cell was selected
* The order of moves in the game

This log helps track the sequence of actions and provides visibility into how the game progressed.

Example:

```
Player X selected row 1, column 2
Player O selected row 0, column 0
Player X selected row 2, column 1
```

### Winner Detection

After every move, the game evaluates the board state to determine whether a player has won.

Winning combinations are checked across:

* Rows
* Columns
* Diagonals

If no winning combination is found and the board is full, the game ends in a **draw**.

### Component Structure

The project follows a simple component hierarchy:

```
App
 ├── GameBoard
 │    └── Square
 ├── Player
 └── GameLog
```

* **GameBoard** manages the grid layout and handles cell selection.
* **Square** represents an individual cell in the grid.
* **Player** displays the current player turn.
* **GameLog** displays the history of moves.

## Running the Project

Clone the repository and install dependencies:

```
npm install
```

Start the development server:

```
npm start
```

The application will run locally at:

```
http://localhost:3000
```

## Learning Goals

This project demonstrates:

* Managing UI state with React Hooks
* Structuring small React applications
* Handling user interactions
* Implementing game logic in a reactive UI
* Tracking and displaying application events

## Possible Improvements

* Add a **game restart / reset** feature
* Highlight the **winning combination**
* Implement **move time travel**
* Add **player name input**
* Persist game history using local storage

## License

This project is intended for learning and demonstration purposes.
