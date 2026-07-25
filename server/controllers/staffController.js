const FoundItem = require("../models/FoundItem");
const getDashboard = async (req, res) => {
  try {
    // Total items ever logged (including delivered)
    const totalFoundItems = await FoundItem.countDocuments();

    // Active items (not delivered – still claimable)
    const activeItems = await FoundItem.countDocuments({
      status: { $ne: "DELIVERED" },
    });

    const pendingClaims = await FoundItem.countDocuments({
      status: "VERIFICATION_PENDING",
    });

    const approvedClaims = await FoundItem.countDocuments({
      status: "CLAIM_APPROVED",
    });

    const deliveredItems = await FoundItem.countDocuments({
      status: "DELIVERED",
    });

    res.status(200).json({
      success: true,
      data: {
        totalFoundItems,
        activeItems,
        pendingClaims,
        approvedClaims,
        deliveredItems,
      },
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const getPendingClaims = async (req, res) => {
  try {
    const claims = await FoundItem.find({
      status: "VERIFICATION_PENDING",
    }).sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      count: claims.length,
      data: claims,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const approveClaim = async (req, res) => {
  try {
    const foundItem = await FoundItem.findById(req.params.id);

    if (!foundItem) {
      return res.status(404).json({
        success: false,
        message: "Found item not found",
      });
    }

    if (foundItem.status !== "VERIFICATION_PENDING") {
      return res.status(400).json({
        success: false,
        message: "Only pending claims can be approved.",
      });
    }

    foundItem.status = "CLAIM_APPROVED";
    foundItem.claimedBy = foundItem.claimDetails.enrollmentNumber;
    foundItem.claimedDate = new Date();

    await foundItem.save();

    res.status(200).json({
      success: true,
      message: "Claim approved successfully",
      data: foundItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const rejectClaim = async (req, res) => {
  try {
    const foundItem = await FoundItem.findById(req.params.id);

    if (!foundItem) {
      return res.status(404).json({
        success: false,
        message: "Found item not found",
      });
    }

    if (foundItem.status !== "VERIFICATION_PENDING") {
      return res.status(400).json({
        success: false,
        message: "Only pending claims can be rejected.",
      });
    }

    foundItem.status = "FOUND";
    foundItem.claimedBy = null;
    foundItem.claimedDate = null;

    await foundItem.save();

    res.status(200).json({
      success: true,
      message: "Claim rejected successfully",
      data: foundItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const returnItem = async (req, res) => {
  try {
    const foundItem = await FoundItem.findById(req.params.id);

    if (!foundItem) {
      return res.status(404).json({
        success: false,
        message: "Found item not found",
      });
    }

    if (foundItem.status !== "CLAIM_APPROVED") {
      return res.status(400).json({
        success: false,
        message: "Only approved claims can be returned.",
      });
    }

    foundItem.status = "DELIVERED";

    await foundItem.save();

    res.status(200).json({
      success: true,
      message: "Item returned successfully",
      data: foundItem,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
module.exports = {
  getDashboard,
  getPendingClaims,
  approveClaim,
  rejectClaim,
  returnItem,
};
