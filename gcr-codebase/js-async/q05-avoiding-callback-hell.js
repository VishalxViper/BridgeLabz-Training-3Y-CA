// Q5 - Frontend Rush: Avoiding Callback Hell

const STAGES = ["design", "build", "test", "deploy", "celebrate"];

// Helper returning a 1-second Promise for a given pipeline stage
function runStagePromise(stageName) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`Stage completed: ${stageName}`);
      resolve(stageName);
    }, 1000);
  });
}

// Callback-style helper for demonstrating nested callback hell
function runStageCallback(stageName, onComplete) {
  setTimeout(() => {
    console.log(`[Callback Hell] Stage completed: ${stageName}`);
    onComplete();
  }, 1000);
}

// 1. Nested callbacks (Callback Hell) - deeply indented and harder to trace errors
function executePipelineCallbackHell() {
  console.log("--- Starting Callback Hell Version ---");
  runStageCallback(STAGES[0], () => {
    runStageCallback(STAGES[1], () => {
      runStageCallback(STAGES[2], () => {
        runStageCallback(STAGES[3], () => {
          runStageCallback(STAGES[4], () => {
            console.log("[Callback Hell] All stages finished.\n");
            executePipelineAsyncAwait();
          });
        });
      });
    });
  });
}

/*
  WHY ASYNC/AWAIT IMPROVES READABILITY:
  - Eliminates deep pyramid nesting ("pyramid of doom") so sequential steps read top-to-bottom.
  - Makes control flow look like synchronous code while still yielding non-blockingly to the Event Loop.
  - Allows unified error handling with standard try/catch blocks instead of scattered error callbacks.
*/
async function executePipelineAsyncAwait() {
  console.log("--- Starting async/await Version ---");
  try {
    for (const stage of STAGES) {
      await runStagePromise(stage);
    }
    console.log("[async/await] Build pipeline completed cleanly!");
  } catch (err) {
    console.error("[async/await] Pipeline error:", err.message);
  }
}

executePipelineCallbackHell();
