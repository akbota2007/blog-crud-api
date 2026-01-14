const express = require("express");
const mongoose = require("mongoose");
const blogRoutes = require("./routes/blogRoutes");

const app = express();

// middleware
app.use(express.json());

// routes
app.use("/blogs", blogRoutes);

// ⛔ НИКАКОГО app.listen ВЫШЕ ЭТОГО МЕСТА

mongoose
  .connect("mongodb://127.0.0.1:27017/testDB")
  .then(() => {
    console.log("✅ MongoDB connected");

    // ✅ СЕРВЕР ЗАПУСКАЕТСЯ ТОЛЬКО ПОСЛЕ CONNECT
    app.listen(3000, () => {
      console.log("🚀 Server running on http://localhost:3000");
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });
