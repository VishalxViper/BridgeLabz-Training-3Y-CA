// Q10 - The Final Delivery: Async Pipeline Debugger

function runDeliveryStep(stepLabel, successMessage, failureReason) {
  return new Promise((resolve, reject) => {
    // Random delay between 1000ms (1s) and 2000ms (2s)
    const delay = Math.floor(Math.random() * 1001) + 1000;

    setTimeout(() => {
      // Simulate random failure (~20% chance per step)
      const isSuccess = Math.random() >= 0.2;
      if (!isSuccess) {
        reject(new Error(`${stepLabel} failed: ${failureReason}`));
        return;
      }
      console.log(successMessage);
      resolve();
    }, delay);
  });
}

function takeOrder() {
  return runDeliveryStep("takeOrder", "Step 1: Order taken", "Restaurant POS offline");
}

function prepare() {
  return runDeliveryStep("prepare", "Step 2: Food prepared", "Kitchen ingredient shortage");
}

function pack() {
  return runDeliveryStep("pack", "Step 3: Package ready", "Missing tamper-evident seal");
}

function dispatch() {
  return runDeliveryStep("dispatch", "Step 4: Out for delivery", "No courier assigned nearby");
}

function deliver() {
  return runDeliveryStep("deliver", "Delivery completed!", "Customer unreachable at gate");
}

/*
  ASYNC BEHAVIOR & EVENT LOOP CONTROL FLOW:
  - Each `await` suspends `runPipeline` without blocking the JS thread/Event Loop.
  - `setTimeout` registers a timer in the host environment; once elapsed, its callback enters
    the macrotask queue and settles the step's Promise.
  - Settling the Promise schedules the continuation of `runPipeline` as a microtask.
  - If any Promise rejects, control jumps immediately to the `catch` block, skipping remaining steps.
*/
async function runPipeline() {
  console.log("Start Pipeline");
  try {
    await takeOrder();
    await prepare();
    await pack();
    await dispatch();
    await deliver();
  } catch (error) {
    console.error("Error details:", error.message);
    console.log("Pipeline failed!");
  }
}

runPipeline();
