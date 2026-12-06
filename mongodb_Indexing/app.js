const { connectDB, client } = require("./config/db");

// 1. SINGLE FIELD INDEX
const singleFieldIndex = async (students) => {
    await students.createIndex({ email: 1 });
    console.log("Created single index on email");

    const stats = await students.find({ email: "rahul@gmail.com" }).explain("executionStats");
    console.log("Stage:", stats.queryPlanner.winningPlan.inputStage.stage); // IXSCAN
};

const resetIndexes = async (students) => {
    await students.dropIndexes();
    console.log("All custom indexes dropped!");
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
