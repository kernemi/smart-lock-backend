import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// 🔐 Shared lock state (server memory)
let lockState = {
  locked: true
};

// ESP32 polls this every 2 seconds
app.get('/api/lock-state', (req, res) => {
  res.json(lockState);
});

// Website updates state
app.post('/api/lock-state', (req, res) => {
  const { locked } = req.body;
  lockState.locked = locked;
  res.json({ success: true, locked });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});