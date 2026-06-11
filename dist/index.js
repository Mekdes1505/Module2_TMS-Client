"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const student_model_1 = require("./models/student.model");
const assessment_model_1 = require("./models/assessment.model");
const api_response_model_1 = require("./models/api-response.model");
const polyfill_1 = require("@js-temporal/polyfill");
// Formatter for Student
const formatStudent = (s) => `${s.name} (ID: ${s.id})`;
// Formatter for Course[]
const formatCourses = (courses) => courses.map(c => `${c.title} [capacity: ${c.capacity}]`).join(", ");
// Example: Student response
const studentResponse = {
    status: "success",
    data: (0, student_model_1.parseStudent)({
        id: "S-001",
        name: "Alice",
        enrollmentDate: polyfill_1.Temporal.PlainDate.from("2026-09-01"),
    }),
    fetchedAt: polyfill_1.Temporal.Instant.from("2026-06-11T09:00:00Z"),
};
console.log((0, api_response_model_1.renderResponse)(studentResponse, formatStudent));
// Example: Course list response
const courseResponse = {
    status: "success",
    data: [
        { title: "Web Development", capacity: 30 },
        { title: "Databases", capacity: 25 },
    ],
    fetchedAt: polyfill_1.Temporal.Instant.from("2026-06-11T09:05:00Z"),
};
console.log((0, api_response_model_1.renderResponse)(courseResponse, formatCourses));
// --- Student processing demo ---
function processStudent(raw) {
    if ((0, student_model_1.isStudent)(raw)) {
        const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
        console.log(`Student ${raw.name} GPA: ${gpaDisplay}`);
    }
    else {
        console.error("Invalid student data received");
    }
}
// ✅ Valid data
processStudent({ id: "STU-001", name: "Hana", gpa: 3.7 });
// → Student Hana GPA: 3.70
// ❌ Invalid data
processStudent(42);
// → Invalid student data received
// ✅ Parse function demo
try {
    const s = (0, student_model_1.parseStudent)({ id: "STU-002", name: "Kebede" });
    console.log(`Parsed student: ${s.name}`);
}
catch (err) {
    console.error(err);
}
console.log((0, student_model_1.parseStudent)({ id: "STU-001", name: "Hana" }));
// → Valid Student object
(0, student_model_1.parseStudent)({ id: 42, name: "Test" });
// ❌ Throws: TypeError: Expected id to be a string, received number
// --- Assessment demo ---
const quiz = {
    id: "QUIZ-001",
    kind: "quiz",
    title: "SQL Basics",
    correctAnswers: 8,
    totalQuestions: 10,
};
const lab = {
    id: "LAB-001",
    kind: "lab",
    title: "REST API Project",
    functionalityScore: 85,
    codeQualityScore: 90,
};
console.log(`Quiz grade: ${(0, assessment_model_1.calculateGrade)(quiz)}%`); // 80
console.log(`Lab grade: ${(0, assessment_model_1.calculateGrade)(lab)}%`); // 87
// ❌ Compiler error if uncommented (readonly enforced):
// quiz.id = "QUIZ-999";
