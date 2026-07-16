const express = require("express");
const router = express.Router();

const {
  createFoundItem,
  getAllFoundItems,
  getFoundItemById,
  updateFoundItem,
deleteFoundItem,

} = require("../controllers/foundItemController");

router.post("/", createFoundItem);
router.get("/", getAllFoundItems);
router.get("/:id", getFoundItemById);
router.put("/:id", updateFoundItem);
router.delete("/:id", deleteFoundItem);
module.exports = router;
