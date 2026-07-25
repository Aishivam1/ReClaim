const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const {
  getAdminDashboard,
  getAllUsers,
  updateUserRole,
  getReports,
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/adminController");

// ✅ ALL routes below require authentication + admin role
router.use(authMiddleware);
router.use(roleMiddleware("ADMIN"));

// Dashboard
router.get("/dashboard", getAdminDashboard);

// User management
router.get("/users", getAllUsers);
router.put("/users/:id/role", updateUserRole);

// Reports
router.get("/reports", getReports);

// Category management
router.get("/categories", getCategories);
router.post("/categories", createCategory);
router.put("/categories/:id", updateCategory);
router.delete("/categories/:id", deleteCategory);

module.exports = router;