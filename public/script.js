async function loadData() {
  const statusEl = document.getElementById("status");
  const tbody = document.getElementById("readingsBody");

  try {
    const curRes = await fetch("/api/readings/current");
    const cur = await curRes.json();
    if (statusEl) {
      statusEl.textContent = cur
        ? "Actuel : " + cur.temperature + " °C | Humidité : " + cur.humidity + " %"
        : "Aucune mesure";
    }

    const listRes = await fetch("/api/readings/last24");
    const list = await listRes.json();
    tbody.innerHTML = "";

    for (const r of list) {
      const tr = document.createElement("tr");
      tr.innerHTML =
        "<td>" + new Date(r.timestamp).toLocaleString() + "</td>" +
        "<td>" + r.temperature + "</td>" +
        "<td>" + r.humidity + "</td>" +
        "<td>" + (r.source || "API") + "</td>";
      tbody.appendChild(tr);
    }
  } catch (err) {
    if (statusEl) {
      statusEl.textContent = "Erreur chargement : " + err.message;
    }
  }
}

document.getElementById("fetchBtn").addEventListener("click", async () => {
  const statusEl = document.getElementById("status");
  if (statusEl) statusEl.textContent = "Récupération en cours...";
  try {
    const res = await fetch("/api/readings/fetch-now", { method: "POST" });
    if (!res.ok) throw new Error("HTTP " + res.status);
    await loadData();
  } catch (err) {
    if (statusEl) statusEl.textContent = "Erreur Fetch : " + err.message;
  }
});

loadData();