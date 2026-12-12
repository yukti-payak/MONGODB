const { connectDB, client } = require("./config/db");

// 1. SINGLE FIELD INDEX
const singleFieldIndex = async (students) => {
    await students.createIndex({ email: 1 });
    console.log("Created single index on email");

    const stats = await students.find({ email: "rahul@gmail.com" }).explain("executionStats");
    console.log("Stage:", stats.queryPlanner.winningPlan.inputStage.stage); // IXSCAN
};

const compoundIndex = async (students) => {
    // 1 = ascending, -1 = descending
    await students.createIndex({ department: 1, age: -1 });
    console.log("Created compound index on department and age");

    const stats = await students
        .find({ department: "CS", age: { $gt: 20 } })
        .explain("executionStats");
    console.log("Stage:", stats.queryPlanner.winningPlan.inputStage.stage); // IXSCAN
};

const multikeyIndex = async (students) => {
    await students.createIndex({ skills: 1 });
    console.log("Created multikey index on skills array");

    const stats = await students
        .find({ skills: "MongoDB" })
        .explain("executionStats");
    console.log("Stage:", stats.queryPlanner.winningPlan.inputStage.stage); // IXSCAN
};

const textIndex = async (students) => {
    await students.createIndex({ bio: "text" });
    console.log("Created text index on bio");

    const stats = await students
        .find({ $text: { $search: "developer" } })
        .explain("executionStats");
    console.log("Stage:", stats.queryPlanner.winningPlan.inputStage.stage); // IXSCAN
};


const uniqueIndex = async (students) => {
    await students.createIndex({ rollNumber: 1 }, { unique: true });
    console.log("Created unique index on rollNumber");

    const stats = await students
        .find({ rollNumber: 101 })
        .explain("executionStats");
    console.log("Stage:", stats.queryPlanner.winningPlan.inputStage.stage); // IXSCAN
};


const resetIndexes = async (students) => {
    await students.dropIndexes();
    console.log("All custom indexes dropped!");
};

const ttlIndex = async (students) => {
    // Deletes documents 3600 seconds (1 hour) after 'createdAt'
    await students.createIndex({ createdAt: 1 }, { expireAfterSeconds: 3600 });
    console.log("Created TTL index on createdAt");

    const stats = await students
        .find({ createdAt: { $lt: new Date() } })
        .explain("executionStats");
    console.log("Stage:", stats.queryPlanner.winningPlan.inputStage.stage); // IXSCAN
};

const partialIndex = async (students) => {
    await students.createIndex(
        { email: 1 },
        { partialFilterExpression: { isActive: true } }
    );
    console.log("Created partial index on email for active students");

    // Note: Query MUST include the filter condition to use the partial index
    const stats = await students
        .find({ email: "rahul@gmail.com", isActive: true })
        .explain("executionStats");
    console.log("Stage:", stats.queryPlanner.winningPlan.inputStage.stage); // IXSCAN
};

const geoIndex = async (students) => {
    await students.createIndex({ location: "2dsphere" });
    console.log("Created 2dsphere index on location");

    const stats = await students.find({
        location: {
            $near: {
                $geometry: { type: "Point", coordinates: [72.8777, 19.0760] },
                $maxDistance: 5000 // meters
            }
        }
    }).explain("executionStats");
    console.log("Stage:", stats.queryPlanner.winningPlan.inputStage.stage); // GEO_NEAR_2DSPHERE
};

const hashedIndex = async (students) => {
    await students.createIndex({ studentId: "hashed" });
    console.log("Created hashed index on studentId");

    // Works for equality matches, not range queries
    const stats = await students
        .find({ studentId: "STU_9981" })
        .explain("executionStats");
    console.log("Stage:", stats.queryPlanner.winningPlan.inputStage.stage); // IXSCAN
};


const run = async () => {
    try {
        const db = await connectDB();
        const students = db.collection("students");

        await singleFieldIndex(students);
  
        console.log("Current Indexes:", await students.indexes());

    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        await client.close();
    }
};

run();
