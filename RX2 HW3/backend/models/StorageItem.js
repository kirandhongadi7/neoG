const mongoose = require("mongoose");

const storageItemSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: true,
      trim: true,
    },
    itemQuantity: {
      type: Number,
      required: true,
      min: 1,
    },
    entryType: {
      type: String,
      default: "Add to storage",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("StorageItem", storageItemSchema);
