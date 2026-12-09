// TASK 1: Connect JavaScript to HTML

console.log("JavaScript is connected");

let statusParagraph = document.getElementById("status");

document.getElementById("changeButton").addEventListener("click", function() {
    statusParagraph.textContent = "Button clicked successfully";
});


// TASK 2: Variables and Operators

const studentName = "Sara";
let marks = 72;
const bonusMarks = 5;

console.log("Student Name:", studentName);
console.log("Original Marks:", marks);

marks = marks + bonusMarks;

console.log("Updated Marks:", marks);

console.log("Data Type of studentName:", typeof studentName);
console.log("Data Type of marks:", typeof marks);

console.log("Marks are 50 or above:", marks >= 50);


// TASK 3: Grade Checker Using Conditions

function checkGrade(studentMarks) {

    if (studentMarks >= 80) {
        return "A";
    }
    else if (studentMarks >= 70) {
        return "B";
    }
    else if (studentMarks >= 60) {
        return "C";
    }
    else if (studentMarks >= 50) {
        return "D";
    }
    else {
        return "F";
    }
}

console.log("Grade for 85:", checkGrade(85));
console.log("Grade for 65:", checkGrade(65));
console.log("Grade for 40:", checkGrade(40));


// TASK 4: Function for PASS or FAIL

function checkResult(marks) {

    if (marks >= 50) {
        return "PASS";
    }
    else {
        return "FAIL";
    }
}

console.log("Result for 75:", checkResult(75));
console.log("Result for 35:", checkResult(35));


// TASK 5: Array and For Loop

let sampleMarks = [62, 75, 81, 49, 90];

console.log("First Mark:", sampleMarks[0]);
console.log("Third Mark:", sampleMarks[2]);

for (let i = 0; i < sampleMarks.length; i++) {
    console.log("Mark:", sampleMarks[i]);
}


// TASK 6: Student Information Object and JSON

let student = {
    name: "Sara",
    rollNumber: "12345",
    marks: 85
};

console.log("Student Name:", student.name);
console.log("Student Marks:", student.marks);

let jsonText = JSON.stringify(student);

console.log("JSON Text:", jsonText);

let newStudent = JSON.parse(jsonText);

console.log("Roll Number:", newStudent.rollNumber);


// TASK 7: Simple Marks Calculator

document.getElementById("addButton").addEventListener("click", function() {

    let first = Number(document.getElementById("firstMarks").value);

    let second = Number(document.getElementById("secondMarks").value);

    let sum = first + second;

    document.getElementById("total").textContent = "Total Marks: " + sum;

});