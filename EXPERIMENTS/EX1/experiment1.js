const EventEmitter = require("events");

// 1. Custom EventEmitter: greet and exit
const emitter = new EventEmitter();

emitter.on("greet", (name) => {
    console.log(`Hello, ${name}!`);
});

emitter.on("exit", () => {
    console.log("Exit event triggered. Goodbye!");
});

emitter.emit("greet", "Student");
emitter.emit("exit");

// 2. DOM-like event handling in Node.js
const dom = new EventEmitter();

dom.on("click", (element) => {
    console.log(`${element} was clicked`);
});

dom.on("mouseover", (element) => {
    console.log(`Mouse is over ${element}`);
});

dom.emit("click", "Submit Button");
dom.emit("mouseover", "Login Form");

// 3. Event loop: nextTick, setTimeout and setImmediate
console.log("\nEvent loop demonstration started");

process.nextTick(() => {
    console.log("process.nextTick()");
});

setTimeout(() => {
    console.log("setTimeout()");
}, 0);

setImmediate(() => {
    console.log("setImmediate()");
});

console.log("Synchronous code finished");
