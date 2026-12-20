const mongoose = require("mongoose");

async function connectDB() {
  try {
    const connectionString = process.env.MONGODB_URI;
    if (!connectionString || connectionString === "your_mongodb_connection_string") {
      throw new Error("MONGODB_URI is missing or still has the placeholder value.");
    }

    await mongoose.connect(connectionString);
    console.log("MongoDB connected successfully.");
    return mongoose.connection;
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Unknown connection error.";
    const safeDetail = detail.replace(/(mongodb(?:\+srv)?:\/\/)[^/\s@]+@/gi, "$1[REDACTED]@");
    console.error(
      `MongoDB connection failed: ${safeDetail} Check the MONGODB_URI, Atlas network access, and database user permissions.`,
    );
    throw error;
  }
}

module.exports = { connectDB };
