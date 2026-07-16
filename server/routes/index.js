const express = require("express");
const router = express.Router();

const foundItemRoutes = require("./foundItemRoutes");

// Home Route
router.get("/", (req, res) => {
    res.send("ReClaim Backend is Running 🚀");
});

// Found Item Routes
router.use("/api/found-items", foundItemRoutes);

module.exports = router;