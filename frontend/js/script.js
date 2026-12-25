
// ======================================
// CAMPUSCARE - COMPLETE SCRIPT.JS
// Secure Session Authentication
// Login + Add + View + Edit + Delete + Logout
// ======================================

const API = "http://127.0.0.1:8080";

// ======================================
// COMMON API SETTINGS
// ======================================

async function apiFetch(url, options = {}) {

    return fetch(url, {
        ...options,
        credentials: "include"
    });

}


// ======================================
// 1. LOGIN FUNCTIONALITY
// ======================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;

        if (username === "" || password === "") {
            alert("Please enter username and password.");
            return;
        }

        try {

            const response = await apiFetch(
                API + "/api/admin/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username: username,
                        password: password
                    })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Invalid username or password."
                );
            }

            alert("Login successful! Welcome to CampusCare.");

            window.location.href = "dashboard.html";

        } catch (error) {

            console.error("Login Error:", error);
            alert(error.message || "Unable to connect to server.");

        }

    });

}


// ======================================
// 2. ADD STUDENT - POST API
// ======================================

const studentForm = document.getElementById("studentForm");

if (studentForm) {

    studentForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const newStudent = {

            rollNumber: Number(document.getElementById("rollNumber").value.trim()),
            name: document.getElementById("studentName").value.trim(),
            email: document.getElementById("email").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            department: document.getElementById("department").value.trim(),
            year: Number(document.getElementById("year").value),
            marks: Number(document.getElementById("marks").value)

        };

        try {

            const response = await apiFetch(
                API + "/api/students",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(newStudent)
                }
            );

            if (!response.ok) {
                throw new Error("Unable to add student. Status: " + response.status);
            }

            alert("Student added successfully!");

            studentForm.reset();

        } catch (error) {

            console.error("Add Student Error:", error);
            alert("Unable to add student. Please check your login session.");

        }

    });

}


// ======================================
// 3. VIEW STUDENTS - GET API
// ======================================

const studentTableBody = document.getElementById("studentTableBody");

if (studentTableBody) {

    let allStudents = [];

    async function loadStudents() {

        try {

            const response = await apiFetch(
                API + "/api/students"
            );

            if (response.status === 401 || response.status === 403) {
                alert("Your login session has expired. Please login again.");
                window.location.href = "login.html";
                return;
            }

            if (!response.ok) {
                throw new Error("HTTP Error: " + response.status);
            }

            allStudents = await response.json();

            const totalStudents = document.getElementById("totalStudents");

            if (totalStudents) {
                totalStudents.textContent = allStudents.length;
            }

            displayStudents(allStudents);

        } catch (error) {

            console.error("Error loading students:", error);

            studentTableBody.innerHTML = `
                <tr>
                    <td colspan="8">Unable to load student records.</td>
                </tr>
            `;

        }

    }


    function displayStudents(students) {

        studentTableBody.innerHTML = "";

        if (students.length === 0) {

            studentTableBody.innerHTML = `
                <tr>
                    <td colspan="8">No students found.</td>
                </tr>
            `;

            return;

        }

        students.forEach(function(student) {

            const row = document.createElement("tr");

            const values = [
                student.rollNumber,
                student.name,
                student.email,
                student.phone,
                student.department,
                student.year,
                student.marks
            ];

            values.forEach(function(value) {

                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);

            });

            const actionCell = document.createElement("td");

            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-button";

            deleteButton.addEventListener("click", function() {
                deleteStudent(student.rollNumber);
            });

            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);

            studentTableBody.appendChild(row);

        });

    }


    // ======================================
    // DELETE STUDENT
    // ======================================

    async function deleteStudent(rollNumber) {

        const confirmDelete = confirm(
            "Are you sure you want to delete student with Roll Number " +
            rollNumber + "?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            const response = await apiFetch(
                API + "/api/students/" + rollNumber,
                {
                    method: "DELETE"
                }
            );

            if (!response.ok) {
                throw new Error("Delete failed. Status: " + response.status);
            }

            const message = await response.text();

            alert(message || "Student deleted successfully!");

            await loadStudents();

        } catch (error) {

            console.error("Delete Student Error:", error);
            alert("Unable to delete student. Please check your login session.");

        }

    }


    // ======================================
    // SEARCH STUDENTS
    // ======================================

    const searchInput = document.getElementById("searchStudent");

    if (searchInput) {

        searchInput.addEventListener("input", function() {

            const searchValue = searchInput.value.toLowerCase().trim();

            const filteredStudents = allStudents.filter(function(student) {

                return (
                    String(student.rollNumber).toLowerCase().includes(searchValue) ||
                    String(student.name).toLowerCase().includes(searchValue)
                );

            });

            displayStudents(filteredStudents);

        });

    }

    loadStudents();

}


// ======================================
// 4. EDIT STUDENT
// ======================================

const searchButton = document.getElementById("searchButton");

if (searchButton) {

    const searchId = document.getElementById("searchId");
    const searchMessage = document.getElementById("searchMessage");
    const editStudentForm = document.getElementById("editStudentForm");

    const rollNumber = document.getElementById("rollNumber");
    const studentName = document.getElementById("studentName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const department = document.getElementById("department");
    const year = document.getElementById("year");
    const marks = document.getElementById("marks");

    let currentStudent = null;


    function setFormEnabled(enabled) {

        editStudentForm.querySelectorAll("input").forEach(function(input) {

            if (input.id !== "rollNumber") {
                input.disabled = !enabled;
            }

        });

        editStudentForm.querySelectorAll("button").forEach(function(button) {
            button.disabled = !enabled;
        });

    }

    setFormEnabled(false);


    // SEARCH STUDENT

    searchButton.addEventListener("click", async function() {

        const id = searchId.value.trim();

        if (id === "") {

            searchMessage.textContent = "Please enter a roll number.";
            searchMessage.style.color = "red";
            return;

        }

        try {

            searchMessage.textContent = "Searching student...";
            searchMessage.style.color = "blue";

            const response = await apiFetch(
                API + "/api/students"
            );

            if (!response.ok) {
                throw new Error("Unable to fetch students. Status: " + response.status);
            }

            const students = await response.json();

            const student = students.find(function(s) {
                return String(s.rollNumber) === id;
            });

            if (!student) {

                currentStudent = null;
                setFormEnabled(false);
                editStudentForm.reset();

                searchMessage.textContent = "Student not found!";
                searchMessage.style.color = "red";

                return;

            }

            currentStudent = student;

            rollNumber.value = student.rollNumber ?? "";
            studentName.value = student.name ?? "";
            email.value = student.email ?? "";
            phone.value = student.phone ?? "";
            department.value = student.department ?? "";
            year.value = student.year ?? "";
            marks.value = student.marks ?? "";

            setFormEnabled(true);

            searchMessage.textContent = "Student found successfully!";
            searchMessage.style.color = "green";

        } catch (error) {

            console.error("Search error:", error);

            searchMessage.textContent = "Error searching student.";
            searchMessage.style.color = "red";

        }

    });


    // UPDATE STUDENT

    editStudentForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        if (!currentStudent) {

            searchMessage.textContent = "Please search for a student first.";
            searchMessage.style.color = "red";
            return;

        }

        const updatedStudent = {

            rollNumber: currentStudent.rollNumber,
            name: studentName.value.trim(),
            email: email.value.trim(),
            phone: phone.value.trim(),
            department: department.value.trim(),
            year: Number(year.value),
            marks: Number(marks.value)

        };

        try {

            const response = await apiFetch(
                API + "/api/students/" + currentStudent.rollNumber,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(updatedStudent)
                }
            );

            if (!response.ok) {
                throw new Error("Update failed: " + response.status);
            }

            const responseText = await response.text();

            if (responseText) {
                currentStudent = JSON.parse(responseText);
            } else {
                currentStudent = updatedStudent;
            }

            searchMessage.textContent = "Student details updated successfully!";
            searchMessage.style.color = "green";

            alert("Student updated successfully!");

        } catch (error) {

            console.error("Update error:", error);

            searchMessage.textContent = "Unable to update student.";
            searchMessage.style.color = "red";

        }

    });


    // RESET FORM

    editStudentForm.addEventListener("reset", function() {

        currentStudent = null;

        setTimeout(function() {

            setFormEnabled(false);
            searchMessage.textContent = "Search for a student to edit.";

        }, 0);

    });

}


// ======================================
// 5. LOGOUT FUNCTIONALITY
// ======================================

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {

    logoutButton.addEventListener("click", async function(event) {

        event.preventDefault();

        try {

            const response = await apiFetch(
                API + "/api/admin/logout",
                {
                    method: "POST"
                }
            );

            if (!response.ok) {
                throw new Error("Logout failed.");
            }

            alert("You have logged out successfully!");

            window.location.href = "login.html";

        } catch (error) {

            console.error("Logout Error:", error);

            alert("Unable to logout. Please try again.");

        }

    });

}

// ======================================
// END OF CAMPUSCARE SCRIPT
// ======================================
