# JavaScript Assignment 4 - ES6 Classes, Objects, RegExp & DOM Forms

Separate `.js` files for Questions 1 through 9 using core ES6+ JavaScript (no external frameworks).

## Included Files
- `q01-ecommerce-product-manager.js` - `Product` class, discount calculation, and `filter()` for `price > 1000`
- `q02-student-form-validator.js` (+ `q02-student-form-validator.html`) - RegExp form validation with green/red visual borders
- `q03-library-management-system.js` - `Book` class with `issueBook()`, `returnBook()`, available book filter, and ISBN lookup
- `q04-custom-form-builder.js` (+ `q04-custom-form-builder.html`) - `FormBuilder` class rendering inputs via `innerHTML` and extracting values with `getFormData()`
- `q05-movie-ticket-booking.js` (+ `q05-movie-ticket-booking.html`) - RegExp validation (name, email, seats 1-10) storing `{ name, email, seats }`
- `q06-employee-management-system.js` - `Employee` class with `getAnnualSalary()`, `applyBonus()`, and `reduce()` company payout
- `q07-login-form-validation.js` (+ `q07-login-form-validation.html`) - Username and strong password RegExp validation with detailed messages
- `q08-dynamic-object-updater.js` (+ `q08-dynamic-object-updater.html`) - Real-time `user` object editing and DOM rendering
- `q09-shopping-cart-total.js` - `Cart` class with `getTotal()` and RegExp coupon validation (`SAVE20`, `DISC10`)

## How to Run in VS Code
1. Extract `js-assignment-4.zip` and open the `js-assignment-4` folder in VS Code.
2. Run any `.js` file directly in the VS Code terminal (`Ctrl + ~`):
   ```bash
   node q01-ecommerce-product-manager.js
   ```
3. For the interactive browser form questions (`q02`, `q04`, `q05`, `q07`, `q08`), open their matching `.html` files with **Live Server**.
