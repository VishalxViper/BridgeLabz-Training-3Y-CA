# JavaScript Assignment 7 - DOM Manipulation & Events

Separate `.js` files for Questions 1 through 9 paired with clean `index.html` and `style.css` files using pure HTML, CSS, and core ES6+ JavaScript (no external frameworks).

## Included Folders
- `q01-product-list-manager/` (`q01-product-list-manager.js`, `index.html`, `style.css`) - Event delegation add/edit/delete with auto-save outside click
- `q02-live-character-counter/` (`q02-live-character-counter.js`, `index.html`, `style.css`) - 100-char counter with yellow (<=20) and red (0 + `preventDefault()`) states
- `q03-multi-step-form/` (`q03-multi-step-form.js`, `index.html`, `style.css`) - 3-step validated wizard with Next/Back and summary view
- `q04-theme-switcher/` (`q04-theme-switcher.js`, `index.html`, `style.css`) - Light/Dark/Blue switcher using `setAttribute()` and `data-theme`
- `q05-image-gallery-modal/` (`q05-image-gallery-modal.js`, `index.html`, `style.css`) - 6-image modal preview with `stopPropagation()` and outside-click close
- `q06-realtime-table-filter/` (`q06-realtime-table-filter.js`, `index.html`, `style.css`) - Case-insensitive live student table search with "No results found"
- `q07-mouse-path-coordinates/` (`q07-mouse-path-coordinates.js`, `index.html`, `style.css`) - 400x400 box tracking `clientX`/`clientY` and dropping red dots on `dblclick`
- `q08-custom-dropdown/` (`q08-custom-dropdown.js`, `index.html`, `style.css`) - Custom dropdown using capturing-phase outside-click close
- `q09-form-submit-blocker/` (`q09-form-submit-blocker.js`, `index.html`, `style.css`) - `preventDefault()` submit blocker with live error clearing

## How to Run in VS Code
1. Extract `js-assignment-7-dom.zip` and open the `js-assignment-7-dom` folder in VS Code.
2. Open any question's `index.html` using **Live Server** to interact with the DOM in your browser, or run any `.js` file with Node.js (`node q01-product-list-manager/q01-product-list-manager.js`).
