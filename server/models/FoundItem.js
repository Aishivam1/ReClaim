const mongoose = require("mongoose");

const foundItemSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
      trim: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    brand: {
      type: String,
      trim: true,
    },

    color: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },
    image: {
      type: String,
      default: null,
    },

    foundArea: {
      type: String,
      required: true,
      trim: true,
    },

    foundDate: {
      type: Date,
      required: true,
    },

    foundBy: {
      type: String,
      required: true,
      trim: true,
    },
    claimedBy: {
      type: String,
      default: null,
    },

    claimedDate: {
      type: Date,
      default: null,
    },

    claimDetails: {
      studentName: {
        type: String,
        trim: true,
      },

      enrollmentNumber: {
        type: String,
        trim: true,
      },

      phone: {
        type: String,
        trim: true,
      },

      email: {
        type: String,
        trim: true,
      },

      hiddenIdentification: {
        type: String,
        trim: true,
      },

      additionalNotes: {
        type: String,
        trim: true,
      },
    },

    receivedDate: {
      type: Date,
      required: true,
    },

    receivedBy: {
      type: String,
      required: true,
      trim: true,
    },

    rackNumber: {
      type: String,
      trim: true,
    },

    status: {
      type: String,
      enum: ["FOUND", "VERIFICATION_PENDING", "CLAIMED", "RETURNED"],
      default: "FOUND",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("FoundItem", foundItemSchema);
