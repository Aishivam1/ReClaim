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
    const foundItems = await FoundItem.find();

    res.status(200).json({
      success: true,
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
  deleteFoundItem,
};
