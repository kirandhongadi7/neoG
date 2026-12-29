require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db/db.connect");
const StorageItem = require("./models/StorageItem");
const DispatchedItem = require("./models/DispatchedItem");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Inventory Admin API is running." });
});

// Add item to storage
app.post("/add-to-store", async (req, res) => {
  try {
    const { itemName, itemQuantity, entryType } = req.body;
    const quantity = Number(itemQuantity);

    if (!itemName || !itemName.trim()) {
      return res.status(400).json({ error: "Item name is required." });
    }
    if (Number.isNaN(quantity) || quantity <= 0) {
      return res
        .status(400)
        .json({ error: "Item quantity must be a positive number." });
    }

    const newItem = new StorageItem({
      itemName: itemName.trim(),
      itemQuantity: quantity,
      entryType: entryType || "Add to storage",
    });

    const savedItem = await newItem.save();
    return res.status(201).json(savedItem);
  } catch (error) {
    console.error("Error adding item to storage:", error.message);
    return res.status(500).json({ error: "Failed to add item to storage." });
  }
});

// Add removed/dispatched item from store
app.post("/remove-from-store", async (req, res) => {
  try {
    const { itemName, itemQuantity, entryType } = req.body;
    const quantity = Number(itemQuantity);

    if (!itemName || !itemName.trim()) {
      return res.status(400).json({ error: "Item name is required." });
    }
    if (Number.isNaN(quantity) || quantity <= 0) {
      return res
        .status(400)
        .json({ error: "Item quantity must be a positive number." });
    }

    const newItem = new DispatchedItem({
      itemName: itemName.trim(),
      itemQuantity: quantity,
      entryType: entryType || "Remove from storage",
    });

    const savedItem = await newItem.save();
    return res.status(201).json(savedItem);
  } catch (error) {
    console.error("Error removing item from storage:", error.message);
    return res
      .status(500)
      .json({ error: "Failed to remove item from storage." });
  }
});

// Get all items added to storage
app.get("/storage-items", async (req, res) => {
  try {
    const items = await StorageItem.find().sort({ createdAt: -1 });
    return res.status(200).json(items);
  } catch (error) {
    console.error("Error fetching storage items:", error.message);
    return res.status(500).json({ error: "Failed to fetch storage items." });
  }
});

// Get all items dispatched/removed from storage
app.get("/dispatched-from-store", async (req, res) => {
  try {
    const items = await DispatchedItem.find().sort({ createdAt: -1 });
    return res.status(200).json(items);
  } catch (error) {
    console.error("Error fetching dispatched items:", error.message);
    return res
      .status(500)
      .json({ error: "Failed to fetch dispatched items." });
  }
});

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
