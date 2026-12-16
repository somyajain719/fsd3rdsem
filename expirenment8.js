
const { MongoClient } = require("mongodb");

// MongoDB connection
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

async function main() {
    try {
        // Connect to MongoDB
        await client.connect();
        console.log("MongoDB Connected Successfully!");

        // Select database and collection
        const db = client.db("studentDB");
        const students = db.collection("students");

        // 1. INSERT 5 STUDENT RECORDS
        console.log("\n1. INSERTING STUDENT RECORDS");

        const result = await students.insertMany([
            {
                name: "Somya",
                age: 21,
                branch: "CSE DS"
            },
            {
                name: "Rahul",
                age: 22,
                branch: "CSE"
            },
            {
                name: "Priya",
                age: 19,
                branch: "IT"
            },
            {
                name: "Aman",
                age: 23,
                branch: "CSE DS"
            },
            {
                name: "Neha",
                age: 20,
                branch: "ECE"
            }
        ]);

        console.log("5 Students Inserted Successfully!");
        console.log("Inserted Count:", result.insertedCount);


        // 2. FIND STUDENTS OLDER THAN 20
        console.log("\n2. STUDENTS OLDER THAN 20");

        const olderStudents = await students
            .find({ age: { $gt: 20 } })
            .toArray();

        console.log(olderStudents);


        // 3. UPDATE STUDENT AGE USING $set
        console.log("\n3. UPDATING STUDENT AGE");

        const updateResult = await students.updateOne(
            { name: "Somya" },
            { $set: { age: 22 } }
        );

        console.log("Student Age Updated Successfully!");
        console.log("Modified Count:", updateResult.modifiedCount);


        // 4. DELETE ONE STUDENT
        console.log("\n4. DELETING ONE STUDENT");

        const deleteResult = await students.deleteOne(
            { name: "Neha" }
        );

        console.log("Student Deleted Successfully!");
        console.log("Deleted Count:", deleteResult.deletedCount);


        // DISPLAY FINAL RECORDS
        console.log("\nFINAL STUDENT RECORDS");

        const finalStudents = await students.find().toArray();

        console.log(finalStudents);

    } catch (error) {
        console.log("Error:", error);
    } finally {
        await client.close();
    }
}

main();
