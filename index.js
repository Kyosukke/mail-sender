const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Basic GET endpoint that returns the current server time
app.get('/time', (req, res) => {
  const now = new Date();

  res.json({
    time: now.toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

