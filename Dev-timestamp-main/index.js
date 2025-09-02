require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// Enable CORS (for FCC testing)
app.use(cors({ optionsSuccessStatus: 200 }));

// Serve static files
app.use(express.static('public'));

// Root route
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});

// Test endpoint
app.get("/api/hello", function (req, res) {
  res.json({ greeting: 'hello API' });
});

// Timestamp endpoint
app.get("/api/:date?", (req, res) => {
  let dateParam = req.params.date;
  let date;

  if (!dateParam) {
    // If no date param, return current date
    date = new Date();
  } else if (!isNaN(dateParam)) {
    // If numeric string, check length
    if (dateParam.length === 10) {
      // Seconds → convert to ms
      date = new Date(parseInt(dateParam) * 1000);
    } else {
      // Milliseconds
      date = new Date(parseInt(dateParam));
    }
  } else {
    // Parse as normal date string
    date = new Date(dateParam);
  }

  // Handle invalid dates
  if (date.toString() === "Invalid Date") {
    return res.json({ error: "Invalid Date" });
  }

  // Return response
  res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});

// Listen on port
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
