const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const {
  createFoundItem,
  getAllFoundItems,
  getFoundItemById,
  updateFoundItem,
  claimFoundItem,
  updateClaim,
  getMyClaims,
  deleteClaim,
  deleteFoundItem,
  approveClaim,
  rejectClaim,
  deliverClaim,
  getPublicCategories,
} = require("../controllers/foundItemController");

// ==================== PUBLIC ROUTES ====================

// ✅ Public categories route – MUST be before /:id
router.get("/categories", authMiddleware, getPublicCategories);

// ✅ Get item by ID – keep this AFTER /categories
router.get("/:id", getFoundItemById);

// ==================== AUTHENTICATED ROUTES ====================

router.get("/", authMiddleware, getAllFoundItems);

// Student routes
router.get("/my-claims", authMiddleware, roleMiddleware("STUDENT"), getMyClaims);

router.post("/:id/claim", authMiddleware, roleMiddleware("STUDENT"), claimFoundItem);
router.put("/:id/claim", authMiddleware, roleMiddleware("STUDENT"), updateClaim);
router.delete("/:id/claim", authMiddleware, roleMiddleware("STUDENT"), deleteClaim);

// Staff + Admin routes
router.post("/", authMiddleware, roleMiddleware("STAFF", "ADMIN"), createFoundItem);
router.put("/:id", authMiddleware, roleMiddleware("STAFF", "ADMIN"), updateFoundItem);
router.put("/:id/approve", authMiddleware, approveClaim);
router.put("/:id/reject", authMiddleware, rejectClaim);
router.put("/:id/deliver", authMiddleware, roleMiddleware("STAFF", "ADMIN"), deliverClaim);

// Admin only
router.delete("/:id", authMiddleware, roleMiddleware("ADMIN", "STAFF"), deleteFoundItem);

module.exports = router;