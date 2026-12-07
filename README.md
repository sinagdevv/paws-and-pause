# Paws & Pause

*A little paws from reality.*

A cozy, responsive, one-page cat café reservation website for students, friends, families, and cat lovers. Pick a date, a time slot, and the number of guests (up to 4) and get an instant confirmation summary.

> **Demo only.** This page does not talk to a real café. Nothing is stored or sent anywhere.

- **Repository:** https://github.com/sinagdevv/paws-and-pause
- **Live website:** https://sinagdevv.github.io/paws-and-pause/
- **Figma design:** https://www.figma.com/design/Iu8vMDauwrF5kYluPmxYez

## Concept
Web Programming Laboratory Activity 3: *Design Your Own Interactive Request Page*. The task is reserving a 60-minute cat café session. The look is a small, cozy, Japanese-inspired café: cream background, pastel pink, matcha, and peach accents, dark cocoa text, and an original sleeping orange cat illustration.

## Technology
Plain HTML5, CSS3, and JavaScript. No frameworks, no build step, no backend, no dependencies.

- `index.html`: semantic structure (`header`, `main`, `section`, `form`, `footer`)
- `style.css`: design tokens as CSS custom properties, CSS Grid and Flexbox, responsive breakpoints
- `script.js`: submit handling, validation, confirmation rendering
- `assets/`: original SVG illustration and icons, locally hosted Outfit and DM Sans fonts (SIL Open Font License files included)

## How to run
Open `index.html` in a browser. Or serve the folder locally:

```
python -m http.server 8000
```

then visit http://localhost:8000/.

## Validation rules
| Rule | Where |
|---|---|
| Name, email, date, time slot, and guests are required | Native HTML `required`; email format uses `type="email"` |
| **A reservation must have 1 to 4 guests** | JavaScript. More than 4 shows: "Our little café can accommodate up to 4 guests per reservation. Please reduce your group size." |
| Guests must be a whole number of at least 1 (rejects 0, negatives, decimals) | JavaScript |
| Date cannot be before today | JavaScript |
| Time slot must be one of the six offered slots | JavaScript |
| If the date is today, the slot cannot have already started | JavaScript |

There is deliberately no `max="4"` on the guests input, so the JavaScript message can appear. On an error the page stays put, the field is marked invalid and focused, and everything typed is kept. On success a confirmation shows the name, email, date, time, guests, and any special requests. User text is inserted with `textContent` only.

## Figma design
The design was made in Figma first (wireframes, six high-fidelity frames, a components and states page, color and text styles, and a prototype). The site was built from it. Details and the measured parity check are in `documentation/testing-report.md`.

## Testing results
43 automated browser checks (Chromium) all passed, including the required tests, regression cases, keyboard use, label activation, HTML-character input, repeated submissions, reset, and no horizontal overflow at 320 to 1920px. Details, limits, and screenshots: `documentation/testing-report.md` and `screenshots/`.

## Project structure
```
index.html  style.css  script.js
assets/{illustrations,icons,fonts}
documentation/   step 1 and 2 notes, wireframes, Figma link, reflection, testing report
screenshots/     the four required screenshots
```
