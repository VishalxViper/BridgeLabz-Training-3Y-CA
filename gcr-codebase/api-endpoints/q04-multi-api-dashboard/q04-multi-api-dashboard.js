// Q4. Multi-API Dashboard (Fetch + Promise.all) -> Port 3004
const BASE_URL = "http://localhost:3004";

function fetchEndpoint(path) {
  return fetch(`${BASE_URL}${path}`).then((res) => {
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} on ${path}`);
    }
    return res.json();
  });
}

function setStatValue(elementId, value) {
  const el = document.getElementById(elementId);
  el.classList.remove("skeleton");
  el.classList.add("kpi-value");
  el.textContent = value;
}

async function loadDashboardMetrics() {
  const warningEl = document.getElementById("dashboardWarning");

  try {
    // Load /users, /orders, and /products simultaneously via Fetch + Promise.all
    const [users, orders, products] = await Promise.all([
      fetchEndpoint("/users"),
      fetchEndpoint("/orders"),
      fetchEndpoint("/products"),
    ]);

    setStatValue("usersStat", users.length);
    setStatValue("ordersStat", orders.length);
    setStatValue("productsStat", products.length);
  } catch (error) {
    console.error("Dashboard load error:", error);
    warningEl.textContent = "Some data could not be loaded.";
    warningEl.style.display = "block";

    // Attempt partial recovery so available metrics still render alongside warning
    const settled = await Promise.allSettled([
      fetchEndpoint("/users"),
      fetchEndpoint("/orders"),
      fetchEndpoint("/products"),
    ]);

    setStatValue("usersStat", settled[0].status === "fulfilled" ? settled[0].value.length : "N/A");
    setStatValue("ordersStat", settled[1].status === "fulfilled" ? settled[1].value.length : "N/A");
    setStatValue("productsStat", settled[2].status === "fulfilled" ? settled[2].value.length : "N/A");
  }
}

loadDashboardMetrics();
