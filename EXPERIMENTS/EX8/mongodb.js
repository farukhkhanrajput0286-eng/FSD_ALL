
use("studentDB");

db.students.insertMany([
  { name: "Aarav", age: 19, course: "B.Tech CSE", city: "Ghaziabad" },
  { name: "Diya", age: 21, course: "B.Tech IT", city: "Noida" },
  { name: "Kabir", age: 22, course: "BCA", city: "Delhi" },
  { name: "Meera", age: 20, course: "B.Tech CSE", city: "Meerut" },
  { name: "Rohan", age: 23, course: "BCA", city: "Ghaziabad" }
]);

// Display all records
db.students.find();

// Find students older than 20
db.students.find({ age: { $gt: 20 } });

// Update student
db.students.updateOne(
  { name: "Diya" },
  { $set: { age: 22 } }
);

// Delete student
db.students.deleteOne({ name: "Meera" });

// Display final records
db.students.find();
