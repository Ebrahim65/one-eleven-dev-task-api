const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// POST endpoint for the webhook
app.post('/sort', (req, res) => {
  const { data } = req.body;

  if (!data || typeof data !== 'string') {
    return res.status(400).json({ error: 'Invalid input: "data" field must be a non-empty string.' });
  }

  // Convert to array of characters, sort alphabetically
  const word = data.split('').sort();

  return res.status(200).json({ word });
});

// Health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'String sort API is running.' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
