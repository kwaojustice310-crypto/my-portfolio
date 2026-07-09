const express = require('express');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON data from the form
app.use(express.json());

// Serve all static files (HTML, CSS, etc.) from the 'public' folder
app.use(express.static('public'));

// Fallback route to serve index.html
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
// Handle the contact form submission
app.post('/send-message', async (req, res) => {
    const { name, email, subject, message } = req.body;

    console.log(`📩 New message from ${name} (${email}): ${message}`);

    // For now, just log it and respond with success
    res.status(200).json({ success: true, message: 'Message received (logged to console)!' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server is running at http://localhost:${PORT}`);
});