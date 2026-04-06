const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// In-memory "database" (like your MongoDB data)
let students = [
  {
    name: "Arun Kumar",
    department: "CSE",
    cgpa: 8.5,
    placed: true,
    company: "TCS"
  },
  {
    name: "Priya Sharma",
    department: "IT",
    cgpa: 9.1,
    placed: true,
    company: "Infosys"
  }
];

// Simulate async database delay
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}


// ================= GET ROUTE =================
// Get all students
app.get("/students", async (req, res) => {
  await delay(1000); // simulate DB delay
  res.json(students);
});


// ================= POST ROUTE =================
// Add new student
app.post("/students", async (req, res) => {
  await delay(1000); // simulate DB delay

  const newStudent = req.body;

  if (!newStudent.name || !newStudent.department) {
    return res.status(400).json({ message: "Invalid data" });
  }

  students.push(newStudent);

  res.json({
    message: "Student added successfully",
    student: newStudent
  });
});


// ================= START SERVER =================
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});