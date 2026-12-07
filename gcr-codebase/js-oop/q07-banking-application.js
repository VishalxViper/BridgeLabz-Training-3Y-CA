// Q7. Banking Application (Private Fields #balance + Error Handling)
"use strict";

class BankAccount {
  #balance;

  constructor(accountHolder, initialBalance = 0) {
    if (initialBalance < 0) {
      throw new Error("Initial balance cannot be negative.");
    }
    this.accountHolder = accountHolder;
    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (typeof amount !== "number" || amount <= 0) {
      throw new Error("Deposit amount must be a positive number.");
    }
    this.#balance += amount;
    console.log(`Deposited ₹${amount}. Updated Balance: ₹${this.#balance}`);
    return this.#balance;
  }

  withdraw(amount) {
    if (typeof amount !== "number" || amount <= 0) {
      throw new Error("Withdrawal amount must be a positive number.");
    }
    if (amount > this.#balance) {
      throw new Error(
        `Insufficient balance: attempted to withdraw ₹${amount}, available ₹${this.#balance}.`
      );
    }
    this.#balance -= amount;
    console.log(`Withdrew ₹${amount}. Updated Balance: ₹${this.#balance}`);
    return this.#balance;
  }

  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount("Vishal", 5000);
console.log(`Account Holder: ${account.accountHolder} | Opening Balance: ₹${account.getBalance()}`);

// Valid deposits & withdrawals
try {
  account.deposit(2500);
  account.withdraw(1800);
} catch (error) {
  console.error("Transaction Failed:", error.message);
}

// Invalid withdrawal exceeding balance (handled with try/catch)
try {
  account.withdraw(10000);
} catch (error) {
  console.error("Withdrawal Error Caught:", error.message);
}

console.log(`Final Balance via getBalance(): ₹${account.getBalance()}`);
