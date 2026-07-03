const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// --- Dashboard Data API ---
app.get('/api/dashboard-data', (req, res) => {
  // This simulates data coming from your database
  const data = {
    stats: {
      projects: 23,
      clients: 34,
      tasks: 165
    },
    activityChart: [
      { day: 'Mon', tasks: 12 },
      { day: 'Tue', tasks: 18 },
      { day: 'Wed', tasks: 15 },
      { day: 'Thu', tasks: 23 },
      { day: 'Fri', tasks: 20 },
      { day: 'Sat', tasks: 10 },
      { day: 'Sun', tasks: 5 },
    ],
    budgetChart: [
      { day: 'Mon', amount: 200 },
      { day: 'Tue', amount: 400 },
      { day: 'Wed', amount: 350 },
      { day: 'Thu', amount: 500 },
      { day: 'Fri', amount: 300 },
      { day: 'Sat', amount: 250 },
      { day: 'Sun', amount: 150 },
    ]
  };
  res.json(data);
});

// Start the server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));