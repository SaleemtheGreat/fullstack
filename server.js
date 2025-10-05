const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const productRoutes = require("./routes/productRoutes");

const app = express();
app.use(bodyParser.json());

// 🔗 Connect to MongoDB
// *** Changed 127.0.0.1 to localhost to check for common binding issue ***
mongoose.connect("mongodb://localhost:27017/productsDB") 
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.log("❌ DB connection error:", err));

// Routes
app.use("/products", productRoutes);

// Start Server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});

