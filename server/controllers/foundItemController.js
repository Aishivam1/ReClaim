const FoundItem = require("../models/FoundItem");
const Category = require("../models/Category");
const { getCategories } = require("./adminController");

// Create Found Item
const createFoundItem = async (req, res) => {
  try {
    console.log(req.body);

    const foundItem = await FoundItem.create(req.body);

    res.status(201).json({
      success: true,
      message: "Found item created successfully",
      data: foundItem,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Found Items
const getAllFoundItems = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const skip = (page - 1) * limit;

    const search = req.query.search || "";
    const status = req.query.status || "";
    const category = req.query.category || "";
    const foundArea = req.query.foundArea || "";
    const sort = req.query.sort || "newest";

    const query = {};

    // ---------- STEP 1: SEARCH FILTER ----------
    query.title = {
      $regex: search,
      $options: "i",
    };

    // ---------- STEP 2: CATEGORY FILTER ----------
    if (category) query.category = category;

    // ---------- STEP 3: FOUND AREA FILTER ----------
    if (foundArea) query.foundArea = foundArea;

    // ---------- STEP 4: STATUS FILTER (Role-Based) ----------
    if (status) {
      // User explicitly selected a status → respect it
      query.status = status;
    } else {
      // No status filter → decide based on user role
      const user = req.user; // Comes from authMiddleware

      // Check if user is Staff or Admin
      const isStaffOrAdmin =
        user && (user.role === "STAFF" || user.role === "ADMIN");

      if (!isStaffOrAdmin) {
        // Student or unauthenticated user → hide DELIVERED items
        query.status = { $ne: "DELIVERED" };
      }
      // Staff/Admin → no status filter → see all items (including DELIVERED)
    }

    // ---------- STEP 5: SORTING ----------
    let sortOption = {};
    if (sort === "newest") {
      sortOption = { createdAt: -1 };
    } else if (sort === "oldest") {
      sortOption = { createdAt: 1 };
    } else {
      sortOption = { createdAt: -1 }; // default
    }

    // ---------- STEP 6: PAGINATION ----------
    const totalItems = await FoundItem.countDocuments(query);

    const foundItems = await FoundItem.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limit);

    // ---------- STEP 7: RESPONSE ----------
    res.status(200).json({
      success: true,
      page,
      limit,
      totalItems,
      totalPages: Math.ceil(totalItems / limit),
      count: foundItems.length,
      data: foundItems,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Get Found Item By ID
const getFoundItemById = async (req, res) => {
  try {
    const foundItem = await FoundItem.findById(req.params.id);

    if (!foundItem) {
      return res.status(404).json({
        success: false,
        message: "Found item not found",
      });
    }

    res.status(200).json({
      success: true,
      data: foundItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all active categories (public)
// @route   GET /api/found-items/categories
// @access  Private (any authenticated user)
const getPublicCategories = async (req, res) => {
  console.log("✅ getPublicCategories called");
  try {
    console.log("📦 Category model:", Category);
    const categories = await Category.find()
      .select("name icon")
      .sort({ name: 1 });
    console.log("✅ Found:", categories.length, "categories");
    res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    console.error("❌ getPublicCategories error:", error);
    console.error("❌ Error stack:", error.stack);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Update Found Item
const updateFoundItem = async (req, res) => {
  try {
    const foundItem = await FoundItem.findById(req.params.id);

    if (!foundItem) {
      return res.status(404).json({
        success: false,
        message: "Found item not found",
      });
    }

    // 🔥 Business Rule: If status is being set to DELIVERED
    if (req.body.status === "DELIVERED") {
      // Only allow if current status is CLAIM_APPROVED
      if (foundItem.status !== "CLAIM_APPROVED") {
        return res.status(400).json({
          success: false,
          message:
            "Only approved claims can be delivered. Current status: " +
            foundItem.status,
        });
      }

      // Auto-fill deliveredBy if not provided
      if (!req.body.deliveredBy) {
        req.body.deliveredBy = req.user.name || req.user.email || "Staff";
      }

      // Auto-fill deliveredDate if not provided
      if (!req.body.deliveredDate) {
        req.body.deliveredDate = new Date().toISOString();
      }
    }

    // 🔥 Prevent status changes on DELIVERED items (lock them)
    if (foundItem.status === "DELIVERED") {
      // Allow updates to non-status fields, but prevent status changes
      if (req.body.status && req.body.status !== "DELIVERED") {
        return res.status(400).json({
          success: false,
          message: "Delivered items cannot be modified.",
        });
      }
    }

    // Basic Details
    if (req.body.title !== undefined) foundItem.title = req.body.title;
    if (req.body.category !== undefined) foundItem.category = req.body.category;
    if (req.body.brand !== undefined) foundItem.brand = req.body.brand;
    if (req.body.color !== undefined) foundItem.color = req.body.color;
    if (req.body.foundArea !== undefined)
      foundItem.foundArea = req.body.foundArea;
    if (req.body.foundDate !== undefined)
      foundItem.foundDate = req.body.foundDate;
    if (req.body.foundBy !== undefined) foundItem.foundBy = req.body.foundBy;
    if (req.body.rackNumber !== undefined)
      foundItem.rackNumber = req.body.rackNumber;
    if (req.body.description !== undefined)
      foundItem.description = req.body.description;

    // Status
    if (req.body.status !== undefined) foundItem.status = req.body.status;

    // Delivery Details
    if (req.body.deliveredBy !== undefined)
      foundItem.deliveredBy = req.body.deliveredBy;
    if (req.body.deliveredDate !== undefined)
      foundItem.deliveredDate = req.body.deliveredDate;
    if (req.body.deliveryRemark !== undefined)
      foundItem.deliveryRemark = req.body.deliveryRemark;

    await foundItem.save();

    res.status(200).json({
      success: true,
      message: "Found item updated successfully",
      data: foundItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Claim Found Item
const claimFoundItem = async (req, res) => {
  try {
    const foundItem = await FoundItem.findById(req.params.id);

    if (!foundItem) {
      return res.status(404).json({
        success: false,
        message: "Found item not found",
      });
    }

    if (foundItem.status !== "FOUND") {
      return res.status(400).json({
        success: false,
        message: "This item is not available for claiming.",
      });
    }

    foundItem.claimDetails = {
      studentName: req.user.name,
      userId: req.user.userId,
      phone: req.body.phone,
      email: req.body.email,
      hiddenIdentification: req.body.hiddenIdentification,
      additionalNotes: req.body.additionalNotes,
    };
    foundItem.claimedBy = req.user.enrollmentNumber;
    foundItem.claimedDate = new Date();
    foundItem.status = "VERIFICATION_PENDING";

    await foundItem.save();

    res.status(200).json({
      success: true,
      message: "Claim request submitted successfully",
      data: foundItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Update Claim
const updateClaim = async (req, res) => {
  console.log("✅ updateClaim controller called");
  try {
    const foundItem = await FoundItem.findById(req.params.id);

    if (!foundItem) {
      return res.status(404).json({
        success: false,
        message: "Found item not found",
      });
    }

    // Only pending claims can be edited
    if (foundItem.status !== "VERIFICATION_PENDING") {
      return res.status(400).json({
        success: false,
        message: "Claim can no longer be edited.",
      });
    }

    foundItem.claimDetails = {
      studentName: req.user.name,
      userId: req.user.userId,
      phone: req.body.phone,
      email: req.body.email,
      hiddenIdentification: req.body.hiddenIdentification,
      additionalNotes: req.body.additionalNotes,
    };

    await foundItem.save();

    res.status(200).json({
      success: true,
      message: "Claim updated successfully",
      data: foundItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Get My Claims
const getMyClaims = async (req, res) => {
  console.log("getMyClaims reached");
  console.log("User:", req.user);
  try {
    console.log("Logged in user:", req.user);

    const claims = await FoundItem.find({
      "claimDetails.userId": req.user.userId,
    }).sort({ updatedAt: -1 });

    console.log("Claims found:", claims.length);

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
// Delete Claim
const deleteClaim = async (req, res) => {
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
        message: "Only pending claims can be cancelled.",
      });
    }
    if (foundItem.claimDetails.userId !== req.user.userId) {
      return res.status(403).json({
        success: false,
        message: "You cannot cancel this claim.",
      });
    }
    foundItem.claimDetails = undefined;

    foundItem.claimedBy = null;
    foundItem.claimedDate = null;

    foundItem.status = "FOUND";

    await foundItem.save();

    res.status(200).json({
      success: true,
      message: "Claim cancelled successfully",
      data: foundItem,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// Delete Found Item
const deleteFoundItem = async (req, res) => {
  try {
    const foundItem = await FoundItem.findByIdAndDelete(req.params.id);

    if (!foundItem) {
      return res.status(404).json({
        success: false,
        message: "Found item not found",
      });
    }
    // ✅ Prevent deletion of delivered items
    if (foundItem.status === "DELIVERED") {
      return res.status(400).json({
        success: false,
        message: "Delivered items cannot be deleted.",
      });
    }

    await foundItem.deleteOne();

    res.status(200).json({
      success: true,
      message: "Found item deleted successfully",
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
        message: "This claim cannot be approved.",
      });
    }

    foundItem.status = "CLAIM_APPROVED";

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
// @desc    Reject a claim (Staff/Admin)
// @route   PUT /api/found-items/:id/reject
// @access  Private (Staff/Admin)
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
        message: "This claim cannot be rejected.",
      });
    }

    // Reject → reset to FOUND and remove claim details
    foundItem.status = "FOUND";
    foundItem.claimDetails = null; // or undefined; clear the entire object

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

const deliverClaim = async (req, res) => {
  try {
    const foundItem = await FoundItem.findById(req.params.id);

    if (!foundItem) {
      return res.status(404).json({
        success: false,
        message: "Found item not found",
      });
    }

    // Only allow delivery if status is CLAIM_APPROVED
    if (foundItem.status !== "CLAIM_APPROVED") {
      return res.status(400).json({
        success: false,
        message: "Only approved claims can be delivered.",
      });
    }

    // Update status and set delivery info
    foundItem.status = "DELIVERED";
    foundItem.deliveredBy = req.user.name || req.user.email; // or req.user._id
    foundItem.deliveredDate = Date.now();

    await foundItem.save();

    res.status(200).json({
      success: true,
      message: "Item delivered successfully",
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
};
