// Q4 - DevOps Delay: Async Timeout Race

function deployToServer(serverName, delayMs) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate random deployment failure
      if (Math.random() < 0.25) {
        reject(new Error(`${serverName} deployment failed after ${delayMs}ms.`));
        return;
      }
      resolve(`${serverName} (responded in ${delayMs}ms)`);
    }, delayMs);
  });
}

const serverADeploy = deployToServer("Server A", 2000);
const serverBDeploy = deployToServer("Server B", 3000);

// Track whichever server responds first
Promise.race([serverADeploy, serverBDeploy])
  .then((fastestResult) => {
    console.log(`Fastest response: ${fastestResult}`);
  })
  .catch((raceError) => {
    console.error("Race error:", raceError.message);
  });

// Track completion across all servers
Promise.all([serverADeploy, serverBDeploy])
  .then(() => {
    console.log("Deployment completed for all servers");
  })
  .catch((allError) => {
    console.error("All-servers deployment failed:", allError.message);
  });
