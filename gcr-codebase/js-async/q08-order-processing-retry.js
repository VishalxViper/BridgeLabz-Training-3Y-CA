// Q8 - Order Processing Flow: Async Retry Mechanism

function submitOrder() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const succeeded = Math.random() >= 0.5; // Fails ~50% of the time
      if (succeeded) {
        resolve("Order #ORD-9042 confirmed.");
      } else {
        reject(new Error("Payment gateway timeout"));
      }
    }, 400);
  });
}

async function processOrder(maxAttempts = 3) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const confirmation = await submitOrder();
      console.log(`Attempt ${attempt}: Success (${confirmation})`);
      return confirmation;
    } catch (err) {
      console.log(`Attempt ${attempt}: Failed (${err.message})`);
      if (attempt === maxAttempts) {
        throw new Error("Order could not be processed");
      }
    }
  }
}

async function main() {
  try {
    const result = await processOrder(3);
    console.log("Final Outcome:", result);
  } catch (finalError) {
    console.error("Final Outcome:", finalError.message);
  }
}

main();
