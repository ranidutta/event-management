const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/UserRouter");


const app = express();
app.use(cors({
  origin: ["http://localhost:4200", "https://adminapi.mysoulmate.co.in"], // update this with your real frontend URL
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));
app.use(express.json());

// Routes
app.use("/api/users", userRoutes);

// Test root
app.get("/test", (req, res) => {
  res.send("API is working ✅");
});

module.exports = app;