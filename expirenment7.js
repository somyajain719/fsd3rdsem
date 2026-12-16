
const { MongoClient } = require("mongodb");

// MongoDB connection URL
const url = "mongodb://localhost:27017";

// Create MongoDB client
const client = new MongoClient(url);

async function main() {
    try {
        // Connect to MongoDB
        await client.connect();
        console.log("MongoDB Connected Successfully!");

        // Create database
        const db = client.db("studentDB");

        // Create collection
        const collections = await db.listCollections(
            { name: "students" }
        ).toArray();

        if (collections.length === 0) {
            await db.createCollection("students");
            console.log("Students Collection Created!");
        } else {
            console.log("Students Collection Already Exists!");
        }

        // Insert sample student records
        const students = db.collection("students");

        await students.insertMany([
            {
                name: "Somya",
                rollNo: 101,
                branch: "CSE DS",
                year: 2
            },
            {
                name: "Rahul",
                rollNo: 102,
                branch: "CSE",
                year: 2
            },
            {
                name: "Priya",
                rollNo: 103,
                branch: "IT",
                year: 2
            }
        ]);

        console.log("Student Records Inserted Successfully!");

        // Display all students
        const result = await students.find().toArray();

        console.log("Student Records:");
        console.log(result);

    } catch (error) {
        console.log("Error:", error);
    } finally {
        await client.close();
    }
}

main();
