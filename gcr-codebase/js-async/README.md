# JavaScript Assignment 6 - Asynchronous JavaScript (Promises, async/await & Event Loop)

Separate `.js` files for Questions 1 through 10 using core ES6+ JavaScript (no external frameworks).

## Included Files
- `q01-async-coffee-maker.js` - Promise chain (`boilWater` -> `brewCoffee` -> `pourIntoCup`) with random failure `.catch()`
- `q02-micro-vs-macro-scheduler.js` - Microtask vs. macrotask execution order and Event Loop explanation
- `q03-bug-tracker-promise.js` - Callback-to-Promise migration (`getBugs()`) with `console.table()` and error handling
- `q04-devops-async-timeout-race.js` - `Promise.race()` vs. `Promise.all()` across 2s and 3s server responses
- `q05-avoiding-callback-hell.js` - 5-stage pipeline (`design` -> `build` -> `test` -> `deploy` -> `celebrate`) comparing nested callbacks vs. `async/await`
- `q06-product-card-fetcher.js` (+ `q06-product-card-fetcher.html`) - Fake Store API (`https://fakestoreapi.com/products`) fetcher with `try/catch` and dynamic DOM cards
- `q07-lazy-loader-allsettled.js` - `Promise.allSettled()` across profile, posts, and messages with timing via `Date.now()`
- `q08-order-processing-retry.js` - 3-attempt async retry loop for `submitOrder()`
- `q09-debugging-event-loop.js` - Predicted vs. actual microtask/macrotask output order
- `q10-async-delivery-pipeline.js` - 5-step food delivery pipeline (`takeOrder` -> `prepare` -> `pack` -> `dispatch` -> `deliver`) with `async/await` and `try/catch`

## How to Run in VS Code
1. Extract `js-assignment-6.zip` and open the `js-assignment-6` folder in VS Code.
2. Run any `.js` file in the VS Code terminal (`Ctrl + ~`):
   ```bash
   node q01-async-coffee-maker.js
   ```
3. For Q6's optional visual card grid, open `q06-product-card-fetcher.html` with **Live Server**.
