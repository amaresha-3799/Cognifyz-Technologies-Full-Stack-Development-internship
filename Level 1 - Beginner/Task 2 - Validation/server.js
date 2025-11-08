// 1. Setup and Dependencies (TOP of the file)
const express = require('express');
const app = express(); // <--- 'app' is defined here
const port = 3000;

// Add Task 2 global storage here
const dataStorage = [];

// 2. Middleware & View Engine Setup
app.set('view engine', 'ejs');
// Point 'views' to the correct directory (if needed, otherwise Express uses the default 'views' folder)
// app.set('views', path.join(__dirname, 'views')); // Often needed if using a more complex path
app.use(express.urlencoded({ extended: true }));

// Add the Task 2 validation function here
function isValid(data) {
    // ... validation logic ...
}

// 3. Route Handlers (App is now defined and ready to use)
app.get('/', (req, res) => {
    // ... code ...
});

app.post('/submit-task2', (req, res) => { // <--- The problematic code should go here
    // ... Task 2 submission logic ...
});

// 4. Start Server (BOTTOM of the file)
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});