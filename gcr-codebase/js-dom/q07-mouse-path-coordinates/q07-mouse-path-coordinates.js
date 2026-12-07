// Q7: Detect Mouse Path & Coordinates Logger
if (typeof document !== "undefined") {
  const trackingBox = document.getElementById("trackingBox");
  const coordsReadout = document.getElementById("coordsReadout");

  trackingBox.addEventListener("mousemove", (event) => {
    coordsReadout.textContent = `clientX: ${event.clientX}, clientY: ${event.clientY}`;
  });

  trackingBox.addEventListener("dblclick", (event) => {
    const rect = trackingBox.getBoundingClientRect();
    const dot = document.createElement("span");
    dot.className = "red-dot";
    dot.style.left = `${event.clientX - rect.left}px`;
    dot.style.top = `${event.clientY - rect.top}px`;
    trackingBox.appendChild(dot);
  });
} else {
  console.log("Open q07-mouse-path-coordinates/index.html in a browser to track coordinates and double-clicks.");
}
