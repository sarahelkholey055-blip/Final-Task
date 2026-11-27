/**
 * ====================================================================
 * Practical Assignment 3 (Final Project): Student Results Management System
 * JavaScript OOP & Modern ES6+ Features
 * ====================================================================
 */

// Step 2: Encapsulation & Data Protection (Classes & Encapsulation)
class Student {
  #name;
  #grade1;
  #grade2;
  #grade3;
  #attendance;

  constructor(name, grade1, grade2, grade3, attendance) {
    this.name = name;
    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.attendance = attendance;
  }

  // Private helper to validate scores (0 - 100)
  #validateScore(value, fieldName) {
    if (value === "" || value === null || value === undefined) {
      throw new Error(`The (${fieldName}) field is empty! Please enter a value.`);
    }

    const num = Number(value);

    if (isNaN(num)) {
      throw new Error(`The (${fieldName}) value must be a valid number.`);
    }

    if (num < 0 || num > 100) {
      throw new Error(`The (${fieldName}) must be between 0 and 100.`);
    }

    return num;
  }

  // Getters & Setters
  get name() {
    return this.#name;
  }

  set name(value) {
    if (value === undefined || value === null || String(value).trim() === "") {
      throw new Error("Student Name is required and cannot be empty!");
    }
    this.#name = String(value).trim();
  }

  get grade1() {
    return this.#grade1;
  }

  set grade1(value) {
    this.#grade1 = this.#validateScore(value, "Grade One");
  }

  get grade2() {
    return this.#grade2;
  }

  set grade2(value) {
    this.#grade2 = this.#validateScore(value, "Grade Two");
  }

  get grade3() {
    return this.#grade3;
  }

  set grade3(value) {
    this.#grade3 = this.#validateScore(value, "Grade Three");
  }

  get attendance() {
    return this.#attendance;
  }

  set attendance(value) {
    this.#attendance = this.#validateScore(value, "Attendance");
  }

  get average() {
    return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
  }

  get status() {
    return this.average >= 50 ? "Passed" : "Failed";
  }
}

// Step 3: Screen Interaction & Error Catching (DOM & Try/Catch)
const studentsList = [];

const studentNameInput = document.getElementById("studentName");
const subject1Input = document.getElementById("subject1");
const subject2Input = document.getElementById("subject2");
const subject3Input = document.getElementById("subject3");
const attendanceInput = document.getElementById("attendance");

const btnAddStudent = document.getElementById("btnAddStudent");
const btnApplyGrace = document.getElementById("btnApplyGrace");

const errorBox = document.getElementById("errorBox");
const errorMessage = document.getElementById("errorMessage");
const studentsListBox = document.getElementById("studentsListBox");
const reportBox = document.getElementById("reportBox");
const studentsCountBadge = document.getElementById("studentsCountBadge");

function clearInputs() {
  studentNameInput.value = "";
  subject1Input.value = "";
  subject2Input.value = "";
  subject3Input.value = "";
  attendanceInput.value = "";
  studentNameInput.focus();
}

function renderStudentsList() {
  if (studentsList.length === 0) {
    studentsListBox.innerHTML = `
      <div class="text-center py-5 text-muted">
        <i class="bi bi-inbox fs-1 d-block mb-2 opacity-50"></i>
        <p class="mb-0 fw-semibold">No students added yet.</p>
        <small class="text-secondary">Fill in the form and click "Add Student" to view records.</small>
      </div>
    `;
    if (studentsCountBadge) studentsCountBadge.textContent = "0 Students";
    return;
  }

  if (studentsCountBadge) {
    studentsCountBadge.textContent = `${studentsList.length} Students`;
  }

  let tableHtml = `
    <div class="table-responsive">
      <table class="table table-hover table-custom align-middle text-center mb-0">
        <thead>
          <tr>
            <th>#</th>
            <th class="text-start">Student Name</th>
            <th>Grade 1</th>
            <th>Grade 2</th>
            <th>Grade 3</th>
            <th>Average</th>
            <th>Attendance</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
  `;

  studentsList.forEach((student, index) => {
    const isPassing = student.average >= 50;
    const badgeClass = isPassing ? "bg-success" : "bg-danger";

    tableHtml += `
      <tr>
        <td class="fw-semibold text-muted">${index + 1}</td>
        <td class="text-start fw-bold text-dark">${student.name}</td>
        <td><span class="badge bg-light text-dark border">${student.grade1}</span></td>
        <td><span class="badge bg-light text-dark border">${student.grade2}</span></td>
        <td><span class="badge bg-light text-dark border">${student.grade3}</span></td>
        <td class="fw-bold ${isPassing ? 'text-success' : 'text-danger'}">${student.average.toFixed(2)}</td>
        <td><span class="badge bg-info-subtle text-info-emphasis border">${student.attendance}%</span></td>
        <td><span class="badge ${badgeClass} px-2 py-1">${student.status}</span></td>
      </tr>
    `;
  });

  tableHtml += `
        </tbody>
      </table>
    </div>
  `;

  studentsListBox.innerHTML = tableHtml;
}

// Add Student Click Event with Try / Catch
btnAddStudent.onclick = function () {
  try {
    const newStudent = new Student(
      studentNameInput.value,
      subject1Input.value,
      subject2Input.value,
      subject3Input.value,
      attendanceInput.value
    );

    studentsList.push(newStudent);

    errorBox.classList.add("d-none");
    if (errorMessage) errorMessage.textContent = "";

    renderStudentsList();
    clearInputs();

  } catch (error) {
    if (errorMessage) {
      errorMessage.textContent = error.message;
    } else {
      errorBox.textContent = error.message;
    }
    errorBox.classList.remove("d-none");
  }
};

// Step 4: Grace Committee (Array Methods & Template Literals)
btnApplyGrace.onclick = function () {
  if (studentsList.length === 0) {
    reportBox.innerHTML = `
      <div class="alert alert-warning mb-0 text-center py-3">
        <i class="bi bi-exclamation-circle-fill fs-5 me-2"></i>
        <span>Please add students first before activating the Grace Committee.</span>
      </div>
    `;
    return;
  }

  // 1. Filter: Averages between 40 and 49
  const strugglingStudents = studentsList.filter(student => {
    return student.average >= 40 && student.average <= 49;
  });

  if (strugglingStudents.length === 0) {
    reportBox.innerHTML = `
      <div class="alert alert-info mb-0 p-3">
        <h6 class="alert-heading fw-bold mb-2">
          <i class="bi bi-info-circle-fill me-2"></i> Grace Committee Report:
        </h6>
        <p class="mb-0">
          No students currently qualify for grace marks (no students have an average between 40 and 49).
        </p>
      </div>
    `;
    return;
  }

  // 2. Map: Add 5 grace marks
  const boostedAverages = strugglingStudents.map(student => student.average + 5);

  // 3. Reduce: Sum boosted averages and calculate new general average
  const totalBoostedAverage = boostedAverages.reduce((sum, curr) => sum + curr, 0);

  const generalAverageAfterGrace = strugglingStudents.length > 0
    ? (totalBoostedAverage / strugglingStudents.length).toFixed(2)
    : 0;

  const strugglingNames = strugglingStudents.map(student => student.name).join(", ");

  // 4. Output with Template Literals
  reportBox.innerHTML = `
    <div class="report-card">
      <div class="alert alert-success d-flex align-items-center mb-4 p-3 rounded-3" role="alert">
        <i class="bi bi-check-circle-fill fs-3 text-success me-3"></i>
        <div>
          <h6 class="fw-bold mb-1">Grace Committee Activated Successfully!</h6>
          <small class="text-secondary">Added +5 grace marks to all students with averages between 40 and 49.</small>
        </div>
      </div>

      <div class="row g-3 mb-4">
        <div class="col-sm-6">
          <div class="stat-box">
            <span class="text-muted small fw-semibold text-uppercase">Struggling Students</span>
            <div class="stat-number text-danger">${strugglingStudents.length}</div>
          </div>
        </div>
        <div class="col-sm-6">
          <div class="stat-box">
            <span class="text-muted small fw-semibold text-uppercase">New Average After Grace</span>
            <div class="stat-number text-success">${generalAverageAfterGrace}%</div>
          </div>
        </div>
      </div>

      <div class="mb-4">
        <label class="fw-bold text-dark mb-2 d-flex align-items-center gap-2">
          <i class="bi bi-person-lines-fill text-primary"></i>
          <span>Students Eligible for Grace Marks:</span>
        </label>
        <div class="p-3 bg-light rounded-3 border text-primary fw-semibold">
          ${strugglingNames}
        </div>
      </div>

      <div class="table-responsive">
        <label class="fw-bold text-dark mb-2 d-flex align-items-center gap-2">
          <i class="bi bi-table text-primary"></i>
          <span>Adjustment Details:</span>
        </label>
        <table class="table table-bordered table-sm text-center align-middle mb-0">
          <thead class="table-light">
            <tr>
              <th class="text-start">Student Name</th>
              <th>Original Avg</th>
              <th>Grace Marks</th>
              <th>Boosted Avg</th>
              <th>New Status</th>
            </tr>
          </thead>
          <tbody>
            ${strugglingStudents.map((student, index) => {
              const newAvg = boostedAverages[index];
              const isNowPassing = newAvg >= 50;
              return `
                <tr>
                  <td class="fw-bold text-start">${student.name}</td>
                  <td>${student.average.toFixed(2)}</td>
                  <td><span class="badge bg-success-subtle text-success border border-success-subtle">+5</span></td>
                  <td class="fw-bold text-primary">${newAvg.toFixed(2)}</td>
                  <td>
                    <span class="badge ${isNowPassing ? 'bg-success' : 'bg-danger'}">
                      ${isNowPassing ? 'Passed with Grace' : 'Failed'}
                    </span>
                  </td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
};