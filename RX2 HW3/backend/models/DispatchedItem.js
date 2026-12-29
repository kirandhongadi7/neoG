const mongoose = require("mongoose");

const dispatchedItemSchema = new mongoose.Schema(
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
      default: "Remove from storage",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("DispatchedItem", dispatchedItemSchema);
