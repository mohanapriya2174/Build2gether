const express = require("express");
const cors = require("cors");
require("dotenv").config();

const lessonRoutes = require("./routes/lessonRouters");
const authRoutes = require("./routes/authRoutes"); // <- import properly

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes); // login -> /api/auth/login, register -> /api/auth/register
app.use("/lessons", lessonRoutes);

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
