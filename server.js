import "dotenv/config";
import mongoose from "mongoose";
import express from "express";
import Product from "./models/Product.js";

const app = express(); // creates the server

const PORT = process.env.PORT || 3000;
// This is called "middleware bc it runs in the middle, between the request arriving and your route handling"
app.use(express.json()); // Turn JSON request bodies into req.body
app.post("/products", async (req, res) => {
  try {
    const newProduct = await Product.create(req.body);
    res.status(201).json(NewProduct);
  } catch (error) {}
});

//Connect to database first, then start the server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("connected to MongoDB");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`),
); //starts the server
