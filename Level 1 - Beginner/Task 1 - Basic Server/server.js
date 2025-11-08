const express = require('express');
const app = express();
const port = 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');
// Middleware to parse incoming request bodies (Crucial for req.body to work)
app.use(express.urlencoded({ extended: true }));

// 1. Route to render the initial form page
app.get('/', (req, res) => {
    res.render('index', { message: 'Enter your details below' }); 
});

// 2. Route to handle the form submission (The code you asked about)
app.post('/submit-form', (req, res) => {
    const { username, email } = req.body;

    console.log(`Received submission: Username: ${username}, Email: ${email}`);

    // Renders the 'success.ejs' file
    res.render('success', { 
        username: username,
        email: email
    });
});

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});