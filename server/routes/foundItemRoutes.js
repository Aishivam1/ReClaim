const express = require("express");
const router = express.Router();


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
} = require("../controllers/foundItemController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");


// Public
router.get("/", getAllFoundItems);
router.get("/:id", getFoundItemById);


// Student
router.post("/:id/claim", authMiddleware, roleMiddleware("STUDENT"), claimFoundItem);

router.put("/:id/claim", authMiddleware, roleMiddleware("STUDENT"), updateClaim);

router.get("/my-claims", authMiddleware, roleMiddleware("STUDENT"), getMyClaims);

router.delete("/:id/claim", authMiddleware, roleMiddleware("STUDENT"), deleteClaim);


// Staff + Admin
router.post(
  "/",
  authMiddleware,
  roleMiddleware("STAFF", "ADMIN"),
  createFoundItem
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("STAFF", "ADMIN"),
  updateFoundItem
);


// Admin only
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  deleteFoundItem
);


module.exports = router;