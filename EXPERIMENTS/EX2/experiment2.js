const fs = require("fs");

const fileName = "sample.txt";

// CREATE
fs.writeFileSync(fileName, "Hello! This is the original file content.");
console.log("1. File created.");

// READ
let data = fs.readFileSync(fileName, "utf8");
console.log("2. File content:", data);

// UPDATE
fs.appendFileSync(fileName, "\nThis line was added using appendFileSync().");
console.log("3. File updated.");

data = fs.readFileSync(fileName, "utf8");
console.log("Updated content:\n" + data);

// DELETE
fs.unlinkSync(fileName);
console.log("4. File deleted.");
