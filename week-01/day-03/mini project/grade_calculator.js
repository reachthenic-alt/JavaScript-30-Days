// Student object
let student = {
    name: "Lucas William",
    score: 85
};

// Variables
let grade;
let status;
let remark;

// Check if score is valid
if (student.score < 0 || student.score > 100) {
    grade = "Invalid";
    status = "Fail";
    remark = "Score must be between 0 and 100.";
} else {

    // Calculate grade using if/else if
    if (student.score >= 90) {
        grade = "A";
        remark = "Outstanding performance!";
    } else if (student.score >= 80) {
        grade = "B";
        remark = "Good work, keep pushing!";
    } else if (student.score >= 70) {
        grade = "C";
        remark = "Average, you can do better!";
    } else if (student.score >= 60) {
        grade = "D";
        remark = "Needs improvement.";
    } else {
        grade = "F";
        remark = "Please see your lecturer.";
    }

    // Pass/Fail using ternary
    status = student.score >= 60 ? "Pass" : "Fail";
}

// Print full report card
console.log("=== GRADE REPORT ===");
console.log("Student:", student.name);
console.log("Score:", student.score);
console.log("Grade:", grade);
console.log("Status:", status);
console.log("Remark:", remark);
console.log("====================");