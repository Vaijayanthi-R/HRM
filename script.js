
const employeeForm = document.getElementById("employeeForm");
const employeeTable = document.querySelector("#employeeTable tbody");

employeeForm.addEventListener("submit", e => {
  e.preventDefault();
  const id = document.getElementById("empId").value;
  const name = document.getElementById("empName").value;
  const age = document.getElementById("empAge").value;
  const manager = document.getElementById("empManager").value;

  const row = document.createElement("tr");
  row.innerHTML = `<td>${id}</td><td>${name}</td><td>${age}</td><td>${manager}</td>`;
  employeeTable.appendChild(row);

  employeeForm.reset();
});

const leaveForm = document.getElementById("leaveForm");
const leaveList = document.getElementById("leaveList");

leaveForm.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("leaveName").value;
  const reason = document.getElementById("leaveReason").value;
  const date = document.getElementById("leaveDate").value;

  const li = document.createElement("li");
  li.textContent = `${name} - ${date}, Reason: ${reason} (Status: Pending)`;
  leaveList.appendChild(li);

  leaveForm.reset();
});

const eventForm = document.getElementById("eventForm");
const eventList = document.getElementById("eventList");

eventForm.addEventListener("submit", e => {
  e.preventDefault();
  const title = document.getElementById("eventTitle").value;
  const date = document.getElementById("eventDate").value;
  const location = document.getElementById("eventLocation").value;

  const li = document.createElement("li");
  li.textContent = `Event: ${title}, Date: ${date}, Location: ${location}`;
  eventList.appendChild(li);

  eventForm.reset();
});

const meetingForm = document.getElementById("meetingForm");
const meetingList = document.getElementById("meetingList");

meetingForm.addEventListener("submit", e => {
  e.preventDefault();
  const subject = document.getElementById("meetingSubject").value;
  const date = document.getElementById("meetingDate").value;
  const time = document.getElementById("meetingTime").value;
  const platform = document.getElementById("meetingPlatform").value;

  const li = document.createElement("li");
  li.textContent = `Subject: ${subject}, Date: ${date}, Time: ${time}, Platform: ${platform}`;
  meetingList.appendChild(li);

  meetingForm.reset();
});