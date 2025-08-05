const app = require('./app');
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);
});
// This file starts the Express server, listening on the specified port.
// It imports the app from app.js and uses the PORT environment variable or defaults to 5000.
// The server logs a message indicating that it is running and on which port.
