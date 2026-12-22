
let students = [];

let nameInput = document.getElementById("studentName");
let ageInput = document.getElementById("studentAge");
let courseInput = document.getElementById("studentCourse");

let addButton = document.getElementById("addStudent");
let studentList = document.getElementById("studentList");

addButton.addEventListener("click", function() {

    let name = nameInput.value.trim();
    let age = Number(ageInput.value);
    let course = courseInput.value.trim();

    if (name === "" || age <= 0 || course === "") {
        alert("Please enter valid student details!");
        return;
    }

    let student = {
        id: Date.now(),
        name: name,
        age: age,
        course: course
    };

    students.push(student);

    displayStudents();

    nameInput.value = "";
    ageInput.value = "";
    courseInput.value = "";

});

function displayStudents() {

    studentList.innerHTML = "";

    students.forEach(function(student) {

        let card = document.createElement("div");

        card.className = "student-card";

        card.innerHTML = `
            <p><strong>Name:</strong> ${student.name}</p>
            <p><strong>Age:</strong> ${student.age}</p>
            <p><strong>Course:</strong> ${student.course}</p>
            <button class="delete-btn"
                data-id="${student.id}">
                Delete
            </button>
        `;

        studentList.appendChild(card);

    });

    studentList.querySelectorAll(".delete-btn").forEach(function(button) {
        button.addEventListener("click", function() {
            let id = Number(button.dataset.id);

            students = students.filter(function(student) {
                return student.id !== id;
            });

            displayStudents();
        });
    });
}
