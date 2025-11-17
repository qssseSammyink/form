const token = new URLSearchParams(location.search).get("token");

if (!token) alert("Admin token required!");

async function loadData() {
  try {
    const response = await fetch(`/api/list?token=${token}`);
    const entries = await response.json();
    const tbody = document.querySelector("#table tbody");
    tbody.innerHTML = "";

    if (!entries.length) {
      tbody.innerHTML = `<tr><td colspan="5">No submissions found.</td></tr>`;
      return;
    }

    entries.forEach((entry) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${entry.name}</td>
        <td>${entry.email}</td>
        <td>${entry.message}</td>
        <td>${entry.status || "Pending"}</td>
        <td>
          <button onclick="updateStatus('${entry._id}', 'approved')">Approve</button>
          <button onclick="updateStatus('${entry._id}', 'rejected')">Reject</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  } catch (error) {
    alert("Error loading data.");
    console.error(error);
  }
}

async function updateStatus(id, status) {
  try {
    await fetch(`/api/update?token=${token}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    loadData();
  } catch (error) {
    alert("Error updating entry.");
    console.error(error);
  }
}

loadData();
