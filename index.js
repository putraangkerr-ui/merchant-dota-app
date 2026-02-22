const express = require('express');
const app = express();
const path = require('path');

// --- Robust Port Resolution Logic ---

// 1. Check for --port argument
const arg = process.argv.indexOf('--port');
let port = arg > -1 ? parseInt(process.argv[arg + 1]) : undefined;

// 2. If no argument, check for environment variable
if (!port) {
  port = process.env.PORT;
}

// 3. If neither is found, fallback to 3000
if (!port) {
  port = 3000;
}

// --- End of Port Logic ---

// Import routes
const orderRoutes = require('./routes/order');

// Set up view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get('/', (req, res) => {
  res.render('home');
});
app.use('/order', orderRoutes);

// Start server
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
