let students = JSON.parse(localStorage.getItem("students")) || [];

const form = document.getElementById("studentForm");
const tableBody = document.getElementById("studentTable");

function renderTable() {
  tableBody.innerHTML = "";

  students.forEach((student, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.id}</td>
      <td>${student.email}</td>
      <td>${student.contact}</td>
      <td>
        <button class="action-btn" onclick="editStudent(${index})">Edit</button>
        <button class="action-btn" onclick="deleteStudent(${index})">Delete</button>
      </td>
    `;

    tableBody.appendChild(row);
  });

  // Dynamic vertical scrollbar
  document.querySelector(".table-section").style.overflowY =
    students.length > 5 ? "auto" : "hidden";
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const id = document.getElementById("studentId").value.trim();
  const email = document.getElementById("email").value.trim();
  const contact = document.getElementById("contact").value.trim();
  const editIndex = document.getElementById("editIndex").value;

  // Validation
  if (!/^[A-Za-z ]+$/.test(name)) {
    alert("Name must contain only characters");
    return;
  }

  if (!/^[0-9]+$/.test(id)) {
    alert("Student ID must be numeric");
    return;
  }

  if (!/^[0-9]{10,}$/.test(contact)) {
    alert("Contact number must have at least 10 digits");
    return;
  }

  const studentData = { name, id, email, contact };

  if (editIndex === "") {
    students.push(studentData);
  } else {
    students[editIndex] = studentData;
    document.getElementById("editIndex").value = "";
  }

  localStorage.setItem("students", JSON.stringify(students));
  form.reset();
  renderTable();
});

function editStudent(index) {
  const student = students[index];
  document.getElementById("name").value = student.name;
  document.getElementById("studentId").value = student.id;
  document.getElementById("email").value = student.email;
  document.getElementById("contact").value = student.contact;
  document.getElementById("editIndex").value = index;
}

function deleteStudent(index) {
  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  renderTable();
}

renderTable();
