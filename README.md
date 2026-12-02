# Washi boardcraft
 
A Kanban board styled like a desk covered in index cards and masking tape. Drag cards between columns, drag the tape labels to reorder columns, and everything is saved in your browser.
 
![Washi board](./screenshot.png)
 
## Features
 
- Drag cards between columns and reorder them within a column
- Drag a column's tape label to reorder columns
- Add, rename, and delete cards and columns (double-click any title to rename it)
- Progress bar in the header: cards in the last column count as done
- Board is saved to `localStorage`, with a Reset button to restore the starter cards
- Arrow buttons on each card to move it left or right, for keyboard and touch users

## Tech stack
 
- [React 19](https://react.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Vite](https://vite.dev)
- JavaScript, no TypeScript
- The browser's built-in HTML5 drag and drop API (no drag-and-drop library)

## Getting started
 
Requires [Node.js](https://nodejs.org) 18 or newer.
 
```bash
npm install
npm run dev
```
 
Open the URL Vite prints
 
## Project structure
 
```
src/
├── state/
│   ├── initialBoard.js        # Starter data and the shape of the board
│   └── boardReducer.js        # Every board change, as pure functions
├── context/
│   └── BoardContext.jsx       # useReducer + Context, action creators, localStorage
├── hooks/
│   └── useDragDrop.js         # Drag and drop logic shared by cards and columns
├── utils/
│   └── tapes.js               # Tape color names mapped to Tailwind classes
├── components/
│   ├── Header.jsx             # Title, progress bar, reset
│   ├── Board.jsx              # Lays out the columns and handles every drop
│   ├── Column.jsx             # Tape label, card list, drop indicators
│   ├── Card.jsx               # One index card
│   ├── AddItem.jsx            # "Add card" / "Add column" inline form
│   ├── EditableText.jsx       # Text that turns into an input
│   └── IconButton.jsx
├── App.jsx
├── main.jsx
└── index.css                  # Tailwind import and design tokens
```
 
## How it works
 
**Normalized state.** The board is stored as `columnOrder` (a list of ids), `columns` (each with a list of `cardIds`), and `cards` (by id). Each card exists once, so moving it means editing two small id lists instead of copying objects around.
 
**A pure reducer.** All changes (`addCard`, `moveCard`, `moveColumn`, and so on) live in `boardReducer.js`. A helper, `placeBefore`, handles moving both cards and columns. Random ids are created before dispatching, because a reducer must give the same result for the same input.
 
**Context and persistence.** `BoardContext` runs the reducer, exposes friendly action functions (`actions.addCard(columnId, title)`), loads the saved board once with a lazy initializer, and saves after every change.
 
**Drag and drop.** `useDragDrop` tracks two things: what is being dragged, and where it would land (a column plus the card to land in front of). While dragging, cards and columns measure whether the pointer is past their middle to decide "before" or "after". A single `onDrop` on the board then dispatches the move.
 
**Styling.** Colors, fonts, and the card shadow are defined once in the `@theme` block of `index.css`. The tape labels use `clip-path` for their zigzag ends, and each card gets a tiny stable tilt worked out from its id.
 
## Limitations
 
- HTML5 drag and drop doesn't work with touch on most mobile browsers.
- Deleting a card has no confirmation or undo.
- The board lives in one browser's `localStorage.

## Ideas for improvement
 
- Card labels, due dates, and descriptions
- Search that dims cards that don't match
- Unit tests for `boardReducer` with Vitest


## Author
 
[Excellent Okoyanor] · [GitHub](https://github.com/funexlite) · [Portfolio](https://funexlite.github.io)
 