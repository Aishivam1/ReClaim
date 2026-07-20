const FoundItem = require("../models/FoundItem");

// Create Found Item
const createFoundItem = async (req, res) => {
  try {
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
    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    // Search & Filters
    const search = req.query.search || "";
    const status = req.query.status || "";
    const category = req.query.category || "";
    const foundArea = req.query.foundArea || "";
    const sort = req.query.sort || "newest";

    // Build MongoDB Query
    const query = {};

    let sortOption = {};

    if (sort === "newest") {
      sortOption = { createdAt: -1 };
    } else if (sort === "oldest") {
      sortOption = { createdAt: 1 };
    }

    // Search by Title or Item Code
    query.title = {
      $regex: search,
      $options: "i",
    };

    // Filter by Status
    if (status) {
      query.status = status;
    }

    // Filter by Category
    if (category) {
      query.category = category;
    }

    // Filter by Found Area
    if (foundArea) {
      query.foundArea = foundArea;
    }

    // Get total matching records
    const totalItems = await FoundItem.countDocuments(query);

    // Get paginated matching records
    const foundItems = await FoundItem.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limit);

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

// Update Found Item
const updateFoundItem = async (req, res) => {
  try {
    const foundItem = await FoundItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!foundItem) {
      return res.status(404).json({
        success: false,
        message: "Found item not found",
      });
    }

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
      studentName: req.user.studentName,
      enrollmentNumber: req.user.enrollmentNumber,
      phone: req.body.phone,
      email: req.body.email,
      hiddenIdentification: req.body.hiddenIdentification,
      additionalNotes: req.body.additionalNotes,
    };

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
      enrollmentNumber: req.user.enrollmentNumber,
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
  try {
    // Temporary: hardcoded student
    const enrollmentNumber = req.user.enrollmentNumber;

    const claims = await FoundItem.find({
      "claimDetails.enrollmentNumber": enrollmentNumber,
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
    if (foundItem.claimDetails.enrollmentNumber !== req.user.enrollmentNumber) {
      return res.status(403).json({
        success: false,
        message: "You cannot cancel this claim.",
      });
    }
    foundItem.claimDetails = undefined;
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
};
