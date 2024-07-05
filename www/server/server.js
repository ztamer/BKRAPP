const express = require('express');
const path = require('path');

const app = express();

// Serve static files from the parent directory
app.use(express.static(path.join(__dirname, '..')));

// Route to serve the index.html file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`For android server is running on http://10.0.2.2:${PORT}`);
});