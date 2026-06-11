import { Student, isStudent, parseStudent } from "./models/student.model";
import { AssessmentItem, calculateGrade } from "./models/assessment.model";
import { ApiResponse, renderResponse } from "./models/api-response.model";
import { Course } from "./models/course.model";
import { Temporal } from "@js-temporal/polyfill";

// 1. Record the exact moment an enrollment is approved (UTC)
const approvedAt = Temporal.Now.instant();
console.log(`Approved at (UTC): ${approvedAt}`);

// 2. Display in local timezone
const addisTime = approvedAt.toZonedDateTimeISO("Africa/Addis_Ababa");
const londonTime = approvedAt.toZonedDateTimeISO("Europe/London");
console.log(`Addis: ${addisTime.toPlainTime()}`);
console.log(`London: ${londonTime.toPlainTime()}`);
// Same moment, different wall‑clock time

// 3. Course start date (date only, no time)
const courseStart = Temporal.PlainDate.from("2026-09-01");
const today = Temporal.Now.plainDateISO();
const daysUntilStart = today.until(courseStart).total({ unit: "days" });
console.log(`${Math.floor(daysUntilStart)} days until course starts`);

// 4. Assignment deadline duration
const deadline = Temporal.PlainDate.from("2026-12-15");
const remaining = today.until(deadline);
console.log(`${remaining.total({ unit: "days" })} days until assignment is due`);

// --- Student example ---
const studentRes: ApiResponse<Student> = {
  status: "success",
  data: {
    id: "STU-001",
    name: "Dawit Bekele",
    enrollmentDate: Temporal.Now.instant(),
    gpa: 3.4,
  },
  fetchedAt: Temporal.Now.instant(),
};

console.log(
  renderResponse(studentRes, (s) => `${s.name} GPA: ${s.gpa ?? "N/A"}`)
);
// → Dawit Bekele GPA: 3.4

// --- Course list example ---
const courseListRes: ApiResponse<Course[]> = {
  status: "success",
  data: [
    {
      id: "CRS-101",
      title: "Web Development Fundamentals",
      capacity: 30,
      startDate: Temporal.PlainDate.from("2026-09-01"),
    },
  ],
  fetchedAt: Temporal.Now.instant(),
};

console.log(
  renderResponse(courseListRes, (courses) =>
    courses.map((c) => c.title).join(", ")
  )
);
// → Web Development Fundamentals

// --- Student processing demo ---
function processStudent(raw: unknown) {
  if (isStudent(raw)) {
    const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
    console.log(`Student ${raw.name} GPA: ${gpaDisplay}`);
  } else {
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
  const s: Student = parseStudent({ id: "STU-002", name: "Kebede" });
  console.log(`Parsed student: ${s.name}`);
} catch (err) {
  console.error(err);
}

console.log(parseStudent({ id: "STU-001", name: "Hana" }));
// → Valid Student object

try {
  parseStudent({ id: 42, name: "Test" });
} catch (err) {
  console.error("Parse failed:", err);
}
// → Parse failed: TypeError: Expected id to be a string, received number

// --- Assessment demo ---
const quiz: AssessmentItem = {
  id: "QUIZ-001",
  kind: "quiz",
  title: "SQL Basics",
  correctAnswers: 8,
  totalQuestions: 10,
};
const lab: AssessmentItem = {
  id: "LAB-001",
  kind: "lab",
  title: "REST API Project",
  functionalityScore: 85,
  codeQualityScore: 90,
};
console.log(`Quiz grade: ${calculateGrade(quiz)}%`); // 80
console.log(`Lab grade: ${calculateGrade(lab)}%`);   // 87

// ❌ Compiler error if uncommented (readonly enforced):
// quiz.id = "QUIZ-999";
