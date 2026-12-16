
const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

// Create Express application
const app = express();

// Sample student data
let students = [
    { id: "1", name: "Somya", branch: "CSE DS" },
    { id: "2", name: "Rahul", branch: "CSE" },
    { id: "3", name: "Priya", branch: "IT" }
];

// Define GraphQL schema
const schema = buildSchema(`
    type Student {
        id: ID!
        name: String!
        branch: String!
    }

    type Query {
        getStudents: [Student]
        getStudent(id: ID!): Student
    }

    type Mutation {
        addStudent(id: ID!, name: String!, branch: String!): Student
    }
`);

// Define resolver functions
const root = {

    // Get all students
    getStudents: () => {
        return students;
    },

    // Get student by ID
    getStudent: (args) => {
        return students.find(student => student.id === args.id);
    },

    // Add a new student
    addStudent: (args) => {
        const newStudent = {
            id: args.id,
            name: args.name,
            branch: args.branch
        };

        students.push(newStudent);

        return newStudent;
    }
};

// GraphQL endpoint
app.use("/graphql", graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));

// Start server
app.listen(4000, () => {
    console.log("GraphQL Server running at http://localhost:4000/graphql");
});
