const express = require("express");
const cors = require("cors");

const indexRoutes = require("./routes");
const authRoutes = require("./routes/authRoutes");
const foundItemRoutes = require("./routes/foundItemRoutes");
const staffRoutes = require("./routes/staffRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());


app.use("/", indexRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/found-items", foundItemRoutes);
app.use("/api/staff", staffRoutes);
app.use("/api/admin", adminRoutes);

module.exports = app;
