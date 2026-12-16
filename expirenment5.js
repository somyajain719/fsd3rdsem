
const express = require("express");

const app = express();

// Middleware to read JSON data
app.use(express.json());

// Sample student data
let students = [
    { id: 1, name: "Somya", branch: "CSE DS" },
    { id: 2, name: "Rahul", branch: "CSE" },
    { id: 3, name: "Priya", branch: "IT" }
];

// =====================================
// 1. GET ROUTE - Display all students
// =====================================

app.get("/students", (req, res) => {
    res.status(200).json(students);
});

// =====================================
// 2. POST ROUTE - Add a new student
// =====================================

app.post("/students", (req, res) => {
    const newStudent = {
        id: students.length > 0
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name: req.body.name,
        branch: req.body.branch
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
    });
});

// =====================================
// 3. PUT ROUTE - Update student details
// =====================================

app.put("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name;
    student.branch = req.body.branch;

    res.status(200).json({
        message: "Student updated successfully",
        student: student
    });
});

// =====================================
// 4. DELETE ROUTE - Delete a student
// =====================================

app.delete("/students/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.status(200).json({
        message: "Student deleted successfully"
    });
});

// =====================================
// START SERVER
// =====================================

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
