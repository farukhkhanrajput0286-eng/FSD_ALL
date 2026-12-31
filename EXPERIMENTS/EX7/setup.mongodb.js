// Run this script inside mongosh (local MongoDB or Atlas).

const studentDB = db.getSiblingDB("studentDB");

// Create the collection if it does not already exist.
if (!studentDB.getCollectionNames().includes("students")) {
    studentDB.createCollection("students");
}

// Insert one setup document so the database is stored and visible.
studentDB.students.updateOne(
    { rollNo: "SETUP" },
    { $setOnInsert: { rollNo: "SETUP", name: "Setup Record" } },
    { upsert: true }
);

print("Database: " + studentDB.getName());
print("Collections: " + studentDB.getCollectionNames());
print("Experiment 7 setup completed.");
