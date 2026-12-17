# Calculator & Converter

A small interactive web app built with plain HTML, CSS and vanilla JavaScript.
No frameworks or libraries are used.

Course: Web Programming
**Student:** shahd shaban kamel
**Reg. Number:** 231012893
**Scenario:** A - Calculator & Converter App

## Live Demo

https://shahdshaban197-art.github.io/calculator-converter/

## Features

**Calculator**
- Calculator layout built with CSS Grid
- Number buttons, decimal point (only one dot per number)
- Add, subtract, multiply and divide, including chained operations (`5 + 3 × 2`)
- Equals, and a new calculation starts after a result
- Clear (C) and delete last digit (⌫)
- Percentage (%) and sign change (±)
- Friendly message for division by zero
- Results rounded to avoid long decimals (`0.1 + 0.2 = 0.3`)
- Keyboard support (numbers, operators, Enter, Backspace, Escape)

**History**
- List of the last calculations, newest on top
- Click an item to reuse its result
- Saved in `localStorage`, so it stays after refresh
- Clear history button with confirmation

**Converter**
- Tabs to switch between Calculator and Converter
- Unit converter: cm ↔ inch, kg ↔ lb, °C ↔ °F, with live conversion while typing
- Currency converter: EGP, USD and EUR using fixed rates
- Input validation with red error messages

**General**
- Dark / light theme, remembered in `localStorage`
- Responsive design for phone and laptop

## Technologies

- HTML5 (semantic tags)
- CSS3 (Grid, Flexbox, CSS variables, media queries)
- JavaScript ES6+ (DOM API, events, `localStorage`, `JSON`)

## Project Structure

```
├── index.html   # page structure
├── style.css    # styling, themes, responsive rules
├── main.js      # all the logic
└── README.md
```

## How to Run

1. Download or clone this repository.
2. Keep `index.html`, `style.css` and `main.js` in the same folder.
3. Open `index.html` in a browser (or use **Live Server** in VS Code).
4. Open the browser Console (F12) to see the `console.log` messages.
