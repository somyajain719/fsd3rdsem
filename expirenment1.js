
const EventEmitter = require("events");

// ==========================================
// 1. CUSTOM EVENT EMITTER
// ==========================================

console.log("\n===== 1. CUSTOM EVENT EMITTER =====");

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();

// Greet event
myEmitter.on("greet", () => {
    console.log("Hello! Welcome to Node.js Events.");
});

// Exit event
myEmitter.on("exit", () => {
    console.log("Exit event triggered. Goodbye!");
});

// Trigger events
myEmitter.emit("greet");
myEmitter.emit("exit");


// ==========================================
// 2. DOM-LIKE EVENT HANDLING
// ==========================================

console.log("\n===== 2. DOM-LIKE EVENT HANDLING =====");

const domEmitter = new EventEmitter();

// Click event
domEmitter.on("click", () => {
    console.log("Button clicked!");
});

// Mouseover event
domEmitter.on("mouseover", () => {
    console.log("Mouse is over the button!");
});

// Submit event
domEmitter.on("submit", (username) => {
    console.log("Form submitted by: " + username);
});

// Trigger events
domEmitter.emit("click");
domEmitter.emit("mouseover");
domEmitter.emit("submit", "Somya");


// ==========================================
// 3. NODE.JS EVENT LOOP
// ==========================================

console.log("\n===== 3. NODE.JS EVENT LOOP =====");

console.log("Start");

setTimeout(() => {
    console.log("setTimeout executed");
}, 0);

setImmediate(() => {
    console.log("setImmediate executed");
});

process.nextTick(() => {
    console.log("process.nextTick executed");
});

console.log("End");
