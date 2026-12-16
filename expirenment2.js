
const fs = require("fs");

// =====================================
// 1. CREATE FILE
// =====================================

console.log("===== CREATE FILE =====");

fs.writeFileSync("student.txt", "Welcome to Node.js File System!");

console.log("File created successfully.");


// =====================================
// 2. READ FILE
// =====================================

console.log("\n===== READ FILE =====");

const data = fs.readFileSync("student.txt", "utf8");

console.log("File Content:", data);


// =====================================
// 3. UPDATE FILE
// =====================================

console.log("\n===== UPDATE FILE =====");

fs.appendFileSync("student.txt", "\nThis is FSD Experiment 2.");

console.log("File updated successfully.");


// Read updated content
const updatedData = fs.readFileSync("student.txt", "utf8");

console.log("Updated Content:\n" + updatedData);


// =====================================
// 4. DELETE FILE
// =====================================

console.log("\n===== DELETE FILE =====");

fs.unlinkSync("student.txt");

console.log("File deleted successfully.");
