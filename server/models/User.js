const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    enrollmentNumber: {
      type: String,
      trim: true,
      unique: true,
      sparse: true,
    },


    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },

    phone: {
      type: String,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["STUDENT", "STAFF", "ADMIN"],
      default: "STUDENT",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);