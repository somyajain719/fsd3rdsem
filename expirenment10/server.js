
const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// MongoDB connection
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

let students;

// Connect to MongoDB
async function startServer() {
    try {
        await client.connect();

        const db = client.db("studentDB");
        students = db.collection("students");

        console.log("MongoDB Connected Successfully!");

        // GET - Fetch all students
        app.get("/students", async (req, res) => {
            try {
                const data = await students.find().toArray();
                res.status(200).json(data);
            } catch (error) {
                res.status(500).json({ message: error.message });
            }
        });

        // POST - Add a new student
        app.post("/students", async (req, res) => {
            try {
                const result = await students.insertOne(req.body);

                res.status(201).json({
                    message: "Student added successfully",
                    insertedId: result.insertedId
                });
            } catch (error) {
                res.status(500).json({ message: error.message });
            }
        });

        // PUT - Update student
        app.put("/students/:id", async (req, res) => {
            try {
                const { ObjectId } = require("mongodb");
                const id = req.params.id;

                if (!ObjectId.isValid(id)) {
                    return res.status(400).json({
                        message: "Invalid student ID"
                    });
                }

                const result = await students.updateOne(
                    { _id: new ObjectId(id) },
                    { $set: req.body }
                );

                if (result.matchedCount === 0) {
                    return res.status(404).json({
                        message: "Student not found"
                    });
                }

                res.status(200).json({
                    message: "Student updated successfully"
                });
            } catch (error) {
                res.status(500).json({ message: error.message });
            }
        });

        // DELETE - Remove student
        app.delete("/students/:id", async (req, res) => {
            try {
                const { ObjectId } = require("mongodb");
                const id = req.params.id;

                if (!ObjectId.isValid(id)) {
                    return res.status(400).json({
                        message: "Invalid student ID"
                    });
                }

                const result = await students.deleteOne({
                    _id: new ObjectId(id)
                });

                if (result.deletedCount === 0) {
                    return res.status(404).json({
                        message: "Student not found"
                    });
                }

                res.status(200).json({
                    message: "Student deleted successfully"
                });
            } catch (error) {
                res.status(500).json({ message: error.message });
            }
        });

        // Start Express server
        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.log("MongoDB Connection Error:", error);
    }
}

startServer();
