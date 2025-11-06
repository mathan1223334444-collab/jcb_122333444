const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Work = require("./models/Work");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Dummy users for login
const users = [{ username: "admin", password: "12345" }];

// ✅ Login route
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);

  if (user) return res.json({ success: true, message: "Login successful" });
  res.status(401).json({ success: false, message: "Invalid credentials" });
});

// 🟠 Utility function to calculate duration in minutes
function calculateDuration(startTime, endTime) {
  if (!startTime || !endTime) return 0;
  const [sh, sm] = startTime.split(":").map(Number);
  const [eh, em] = endTime.split(":").map(Number);

  const start = sh * 60 + sm;
  const end = eh * 60 + em;

  let diff = end - start;
  if (diff < 0) diff += 24 * 60; // handle overnight shift
  return diff;
}

// ✅ Work routes
app.get("/works", async (req, res) => {
  try {
    const works = await Work.find().sort({ date: -1 });
    res.json(works);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch works" });
  }
});

app.post("/works", async (req, res) => {
  try {
    const { jcb, driver, date, startTime, endTime } = req.body;
    const duration = calculateDuration(startTime, endTime);

    const newWork = new Work({
      jcb,
      driver,
      date,
      startTime,
      endTime,
      duration,
    });

    const saved = await newWork.save();
    res.json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

app.listen(process.env.PORT, () =>
  console.log(`✅ Server running on port ${process.env.PORT}`)
);
