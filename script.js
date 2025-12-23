const form = document.getElementById("leaveForm");
const leaveList = document.getElementById("leaveList");

let leaves = JSON.parse(localStorage.getItem("leaves")) || [];

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const leave = {
    name: name.value,
    type: type.value,
    from: from.value,
    to: to.value,
    status: "Pending"
  };

  leaves.push(leave);
  localStorage.setItem("leaves", JSON.stringify(leaves));
  form.reset();
  renderLeaves();
});

function renderLeaves() {
  leaveList.innerHTML = "";

  leaves.forEach((leave, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${leave.name}</td>
      <td>${leave.type}</td>
      <td>${leave.from}</td>
      <td>${leave.to}</td>
      <td>${leave.status}</td>
      <td>
        <button class="approve" onclick="updateStatus(${index}, 'Approved')">Approve</button>
        <button class="reject" onclick="updateStatus(${index}, 'Rejected')">Reject</button>
      </td>
    `;

    leaveList.appendChild(row);
  });
}

function updateStatus(index, status) {
  leaves[index].status = status;
  localStorage.setItem("leaves", JSON.stringify(leaves));
  renderLeaves();
}

renderLeaves();
