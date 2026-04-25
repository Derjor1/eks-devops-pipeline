// Import the Express framework so we can build a web server
const express = require('express');

// Create an Express application object
const app = express();

// Define which port the application will listen on
// Port 3000 is common for local Node apps
const PORT = 3000;

// Create a route handler for the root URL "/"
// When someone visits the application homepage...
app.get('/', (req, res) => {

  // Send this response back to the browser
  res.send('Hello from EKS DevOps Pipeline');

});

// Start the web server and make it listen on port 3000
app.listen(PORT, () => {

  // Print a startup message in the terminal so we know the app is running
  console.log(`App running on port ${PORT}`);

});