const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/movieverseDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
const db = mongoose.connection;
db.on("error", console.error.bind(console, "MongoDB error:"));
db.once("open", () => console.log("MongoDB connected"));

// Schema
const reviewSchema = new mongoose.Schema({
  name: String,
  email: String,
  gender: String,
  genres: String,
  likes: String,
  dislikes: String,
  suggestions: String,
});
const Review = mongoose.model("Review", reviewSchema);

// Routes
app.post("/api/reviews", async (req, res) => {
  try {
    const review = new Review(req.body);
    await review.save();
    res.status(201).json({ message: "Review saved!" });
  } catch (err) {
    res.status(500).json({ error: "Failed to save review" });
  }
});

app.get("/api/reviews", async (req, res) => {
  try {
    const reviews = await Review.find().sort({ _id: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch reviews" });
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
