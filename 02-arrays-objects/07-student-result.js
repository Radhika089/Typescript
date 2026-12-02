"use strict";
// Q7. Student Result System
var StudentStatus;
(function (StudentStatus) {
    StudentStatus["Pass"] = "PASS";
    StudentStatus["Fail"] = "FAIL";
})(StudentStatus || (StudentStatus = {}));
const students = [
    {
        id: 1,
        name: "Rahul",
        marks: [80, 75, 90],
        status: StudentStatus.Pass,
    },
    {
        id: 2,
        name: "Priya",
        marks: [35, 40, 30],
        status: StudentStatus.Fail,
    },
    {
        id: 3,
        name: "Aman",
        marks: [65, 70, 85],
        status: StudentStatus.Pass,
    },
];
// Write functions to:
// - Calculate average marks.
function averageMarks(student) {
    if (student.marks.length === 0) {
        return 0;
    }
    let totalMarks = 0;
    for (let i = 0; i < student.marks.length; i++) {
        totalMarks += student.marks[i];
    }
    let average = totalMarks / student.marks.length;
    return average;
}
console.log(averageMarks(students[0]));
// - Determine pass/fail.
function determineResult(student) {
    if (averageMarks(student) >= 40) {
        return StudentStatus.Pass;
    }
    else {
        return StudentStatus.Fail;
    }
}
console.log(determineResult(students[0]));
console.log(determineResult(students[1]));
console.log(determineResult(students[2]));
// - Find students who passed.
function findPassedStudents(students) {
    let studentPassed = students.filter((student) => student.status === StudentStatus.Pass);
    return studentPassed;
}
console.log(findPassedStudents(students));
// - Find students by ID.
function findStudentsById(students, id) {
    return students.find((student) => student.id === id);
}
console.log(findStudentsById(students, 2));
// - Calculate class average.
function calculateAverage(student) {
    let totalAverage = 0;
    for (let i = 0; i < student.length; i++) {
        totalAverage += averageMarks(student[i]);
    }
    if (students.length === 0) {
        return 0;
    }
    return totalAverage / student.length;
}
console.log(calculateAverage(students));
