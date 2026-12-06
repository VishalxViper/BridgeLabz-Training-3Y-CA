// Q7 - The Lazy Loader: Promise Combinator Practice (Promise.allSettled)

function loadProfile() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.34) {
        reject(new Error("Profile service timed out"));
      } else {
        resolve("Profile Loaded");
      }
    }, 2000);
  });
}

function loadPosts() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.34) {
        reject(new Error("Posts feed unavailable"));
      } else {
        resolve("Posts Loaded");
      }
    }, 1500);
  });
}

function loadMessages() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.34) {
        reject(new Error("Messages inbox failed to sync"));
      } else {
        resolve("Messages Loaded");
      }
    }, 1000);
  });
}

async function runDashboardLoader() {
  const startTime = Date.now();
  const moduleNames = ["Profile", "Posts", "Messages"];

  // Guarantee at least one random rejection to demonstrate both fulfilled & rejected states
  const loaders = [loadProfile(), loadPosts(), loadMessages()];
  const forcedRejectIndex = Math.floor(Math.random() * loaders.length);
  loaders[forcedRejectIndex] = loaders[forcedRejectIndex].then(
    () => Promise.reject(new Error(`Simulated failure in ${moduleNames[forcedRejectIndex]} module`))
  );

  const outcomes = await Promise.allSettled(loaders);
  const elapsedMs = Date.now() - startTime;

  outcomes.forEach((outcome, index) => {
    const moduleName = moduleNames[index];
    if (outcome.status === "fulfilled") {
      console.log(`[SUCCEEDED] ${moduleName}: ${outcome.value}`);
    } else {
      console.log(`[FAILED] ${moduleName}: ${outcome.reason.message}`);
    }
  });

  console.log(`Total time taken: ${elapsedMs}ms`);
}

runDashboardLoader();
