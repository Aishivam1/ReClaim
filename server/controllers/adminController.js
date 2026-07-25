const User = require("../models/User");
const FoundItem = require("../models/FoundItem");

// @desc    Get admin dashboard stats
// @route   GET /api/admin/dashboard
// @access  Private (Admin only)
const getAdminDashboard = async (req, res) => {
  try {
    // User stats
    const totalStudents = await User.countDocuments({ role: "STUDENT" });
    const totalStaff = await User.countDocuments({ role: "STAFF" });
    const totalAdmins = await User.countDocuments({ role: "ADMIN" });
    const totalUsers = await User.countDocuments();

    // Item stats
    const totalFoundItems = await FoundItem.countDocuments(); // all items
    const activeItems = await FoundItem.countDocuments({
      status: { $ne: "DELIVERED" }, // non‑delivered items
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
        totalUsers,
        totalStudents,
        totalStaff,
        totalAdmins,
        totalFoundItems, // ← renamed
        activeItems,     // ← added
        pendingClaims,
        approvedClaims,
        deliveredItems,
      },
    });
  } catch (error) {
    console.error("Admin dashboard error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get all users (with pagination & search)
// @route   GET /api/admin/users
// @access  Private (Admin only)
const getAllUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const search = req.query.search || "";
    const role = req.query.role || "";

    const query = {};

    // Search filter (name, email, userId)
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
        { userId: { $regex: search, $options: "i" } },
      ];
    }

    // Role filter
    if (role) {
      query.role = role;
    }

    const totalUsers = await User.countDocuments(query);
    const users = await User.find(query)
      .select("-password")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      data: users,
      totalUsers,
      totalPages: Math.ceil(totalUsers / limit),
      currentPage: page,
    });
  } catch (error) {
    console.error("Get users error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private (Admin only)
const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;
    const userId = req.params.id;

    // Validate role
    if (!["student", "staff", "admin"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role. Must be student, staff, or admin.",
      });
    }

    // Prevent admin from changing their own role
    if (userId === req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You cannot change your own role.",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // Prevent changing the last admin (optional but recommended)
    if (user.role === "admin") {
      const adminCount = await User.countDocuments({ role: "admin" });
      if (adminCount <= 1) {
        return res.status(400).json({
          success: false,
          message: "Cannot change the last admin's role.",
        });
      }
    }

    user.role = role;
    await user.save();

    res.status(200).json({
      success: true,
      message: `User role updated to ${role}`,
      data: user,
    });
  } catch (error) {
    console.error("Update role error:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// @desc    Get system reports (items by status, claims timeline, etc.)
// @route   GET /api/admin/reports
// @access  Private (Admin only)
const getReports = async (req, res) => {
  try {
    // Items by status
    const statusStats = await FoundItem.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);

    // Users by role
    const roleStats = await User.aggregate([
      { $group: { _id: "$role", count: { $sum: 1 } } },
    ]);

    // Claims per day (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const claimsTimeline = await FoundItem.aggregate([
      { $match: { claimedDate: { $gte: sevenDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$claimedDate" } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.status(200).json({
      success: true,
      data: {
        statusStats,
        roleStats,
        claimsTimeline,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
const Category = require("../models/Category");

// @desc    Get all categories
// @route   GET /api/admin/categories
// @access  Private (Admin only)
const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Create a new category
// @route   POST /api/admin/categories
// @access  Private (Admin only)
const createCategory = async (req, res) => {
  try {
    const { name, icon } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Category name is required.",
      });
    }

    // Check if category already exists
    const existing = await Category.findOne({
      name: { $regex: new RegExp(`^${name}$`, "i") },
    });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Category already exists.",
      });
    }

    const category = await Category.create({ name, icon });
    res.status(201).json({
      success: true,
      message: "Category created successfully.",
      data: category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Update a category
// @route   PUT /api/admin/categories/:id
// @access  Private (Admin only)
const updateCategory = async (req, res) => {
  try {
    const { name, icon, isActive } = req.body;
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    if (name) category.name = name;
    if (icon !== undefined) category.icon = icon;
    if (isActive !== undefined) category.isActive = isActive;

    await category.save();

    res.status(200).json({
      success: true,
      message: "Category updated successfully.",
      data: category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Delete a category
// @route   DELETE /api/admin/categories/:id
// @access  Private (Admin only)
const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    // Check if category is in use
    const itemsInCategory = await FoundItem.countDocuments({
      category: category.name,
    });

    if (itemsInCategory > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete category. It is used by ${itemsInCategory} found item(s).`,
      });
    }

    await category.deleteOne();

    res.status(200).json({
      success: true,
      message: "Category deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
module.exports = {
  getAdminDashboard,
  getAllUsers,
  updateUserRole,
  getReports,
  deleteCategory,
  updateCategory,
  createCategory,
  getCategories, // ← ADD THIS
};
