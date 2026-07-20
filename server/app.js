const express = require("express");
const cors = require("cors");

const indexRoutes = require("./routes");
const authRoutes = require("./routes/authRoutes");
const foundItemRoutes = require("./routes/foundItemRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());


app.use("/", indexRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/found-items", foundItemRoutes);

module.exports = app;
