import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// 🔐 Shared lock state (server memory)
let lockState = {
  status: "locked" // use "locked" or "unlocked"
};

// ESP32 polls this every 2 seconds
app.get('/api/lock-state', (req, res) => {
  res.json(lockState);
});

// Website updates state
app.post('/api/lock-state', (req, res) => {
  const { status } = req.body;

  // Only allow "locked" or "unlocked"
  if (status === "locked" || status === "unlocked") {
    lockState.status = status;
    res.json({ success: true, status });
  } else {
    res.status(400).json({ success: false, message: "Invalid status" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
