const express = require("express");
const router = express.Router();

const { getDashboard ,
    getPendingClaims,
    approveClaim,
    rejectClaim,
    returnItem
} = require("../controllers/staffController");

router.get("/dashboard", getDashboard);
router.get("/pending-claims", getPendingClaims);
router.put("/claims/:id/approve", approveClaim);
router.put("/claims/:id/reject", rejectClaim);
router.put("/claims/:id/deliver", returnItem);

module.exports = router;