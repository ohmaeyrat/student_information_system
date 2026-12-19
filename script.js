
function addCourse() {

    let table = document.getElementById("courseList");

    let row = table.insertRow();

    row.innerHTML = `
        <td><input type="text" class="course"></td>
        <td><input type="number" class="credit"></td>
        <td><input type="number" class="mark"></td>
    `;
}


function calculateGPA() {

    let name = document.getElementById("name").value;
    let department = document.getElementById("department").value;
    let year = document.getElementById("year").value;
    let semester = document.getElementById("semester").value;

    let credits = document.getElementsByClassName("credit");
    let marks = document.getElementsByClassName("mark");
    let courses = document.getElementsByClassName("course");

    let totalPoints = 0;
    let totalCredits = 0;

    for (let i = 0; i < marks.length; i++) {

        let credit = Number(credits[i].value);
        let mark = Number(marks[i].value);

        if (courses[i].value == "" ||
            credits[i].value == "" ||
            marks[i].value == "" ||
            credit <= 0 || mark < 0 || mark > 100) {

            alert("Please enter valid information for all courses.");
            return;
        }

        let point;

        if (mark >= 90) {
            point = 4.0;
        }
        else if (mark >= 85) {
            point = 3.75;
        }
        else if (mark >= 80) {
            point = 3.5;
        }
        else if (mark >= 75) {
            point = 3.0;
        }
        else if (mark >= 70) {
            point = 2.75;
        }
        else if (mark >= 65) {
            point = 2.5;
        }
        else if (mark >= 60) {
            point = 2.0;
        }
        else if (mark >= 50) {
            point = 1.0;
        }
        else {
            point = 0;
        }

        totalPoints += point * credit;
        totalCredits += credit;
    }

    if (name == "" || department == "" ||
        year == "" || semester == "" || totalCredits == 0) {

        alert("Please complete all student information.");
        return;
    }

    let gpa = totalPoints / totalCredits;

    document.getElementById("result").innerHTML =
        "<h2>GPA Result</h2>" +
        "<p>Student Name: " + name + "</p>" +
        "<p>Department: " + department + "</p>" +
        "<p>Academic Year: " + year + "</p>" +
        "<p>Semester: " + semester + "</p>" +
        "<p>Total Credit Hours: " + totalCredits + "</p>" +
        "<h1>Your GPA: " + gpa.toFixed(2) + "</h1>";
}
