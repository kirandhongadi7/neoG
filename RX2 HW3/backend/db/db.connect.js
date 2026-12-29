const dns = require("dns");
const mongoose = require("mongoose");

let isConnected = false;

const connectDB = async () => {
  if (isConnected || mongoose.connection.readyState === 1) {
    return;
  }

  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error("MONGO_URI is not defined in environment variables.");
  }

  // Workaround for Windows/ISP DNS refusing SRV lookups for mongodb+srv://
  if (mongoUri.startsWith("mongodb+srv://")) {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
  }

  await mongoose.connect(mongoUri);
  isConnected = true;
  console.log("Connected to MongoDB successfully.");
};

module.exports = connectDB;
