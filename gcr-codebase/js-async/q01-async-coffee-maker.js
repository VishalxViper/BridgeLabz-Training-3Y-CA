// Q1 - The Startup Morning: Async Coffee Maker

// Helper to simulate random failure (25% chance by default)
function shouldFail(failureProbability = 0.25) {
  return Math.random() < failureProbability;
}

function boilWater() {
  return new Promise((resolve, reject) => {
    const delayMs = Math.floor(Math.random() * 1001) + 1000; // 1000ms - 2000ms
    setTimeout(() => {
      if (shouldFail()) {
        reject(new Error("Kettle tripped while boiling water."));
        return;
      }
      console.log(`Step 1: Water boiled (${delayMs}ms).`);
      resolve("boiled water");
    }, delayMs);
  });
}

function brewCoffee(waterStatus) {
  return new Promise((resolve, reject) => {
    const delayMs = Math.floor(Math.random() * 1001) + 1000; // 1000ms - 2000ms
    setTimeout(() => {
      if (shouldFail()) {
        reject(new Error(`Coffee grinder jammed while brewing with ${waterStatus}.`));
        return;
      }
      console.log(`Step 2: Coffee brewed (${delayMs}ms).`);
      resolve("fresh espresso");
    }, delayMs);
  });
}

function pourIntoCup(brewedCoffee) {
  return new Promise((resolve, reject) => {
    const delayMs = Math.floor(Math.random() * 1001) + 1000; // 1000ms - 2000ms
    setTimeout(() => {
      if (shouldFail()) {
        reject(new Error(`Cup slipped while pouring ${brewedCoffee}.`));
        return;
      }
      console.log(`Step 3: Poured ${brewedCoffee} into team mugs (${delayMs}ms).`);
      resolve("Coffee ready for the team!");
    }, delayMs);
  });
}

console.log("Starting morning coffee routine...");

boilWater()
  .then((water) => brewCoffee(water))
  .then((brew) => pourIntoCup(brew))
  .then((finalMessage) => {
    console.log(finalMessage);
  })
  .catch((err) => {
    console.error("Morning coffee failed:", err.message);
  });
