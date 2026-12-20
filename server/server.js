const path = require("path");
const cors = require("cors");
const dotenv = require("dotenv");
const express = require("express");

dotenv.config({ path: path.join(__dirname, ".env") });

const { connectDB } = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const complaintRoutes = require("./routes/complaintRoutes");
const { errorMiddleware } = require("./middleware/errorMiddleware");
const { notFoundMiddleware } = require("./middleware/notFoundMiddleware");

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));

app.get("/", (_request, response) => {
  response.json({
    success: true,
    message: "Welcome to QuickFix API",
  });
});

app.get("/api/health", (_request, response) => {
  response.json({
    success: true,
    message: "QuickFix API is running",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/complaints", complaintRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

async function startServer() {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`QuickFix API listening on port ${port}.`);
    });
  } catch (_error) {
    console.error("Server startup cancelled because MongoDB could not be reached.");
    process.exitCode = 1;
  }
}

if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
