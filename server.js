// Dependencies Import
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

// --- 1. Core Server Setup ---
const app = express();
const server = http.createServer(app);
const PORT = 5000; // Frontend script.js में यही port 'http://localhost:5000' उपयोग किया गया है।

// --- 2. CORS (Cross-Origin Resource Sharing) Configuration ---
// यह आवश्यक है क्योंकि frontend (जो संभवतः file:// या अलग port पर चल रहा है) 
// backend port 5000 से कनेक्ट करने का प्रयास करेगा।
app.use(cors());

// --- 3. Socket.IO Integration ---
const io = new Server(server, {
    cors: {
        // Frontend के URL को यहाँ अनुमति दें। 
        // अगर frontend port 3000 पर चल रहा है तो 'http://localhost:3000'
        // या अगर आप सीधे index.html फ़ाइल खोल रहे हैं तो '*' (सभी) का उपयोग करें।
        origin: "*", 
        methods: ["GET", "POST"]
    }
});

// --- 4. Socket Logic ---
io.on('connection', (socket) => {
    // A. New Connection Event
    console.log(`User connected: ${socket.id}`);

    // B. Listen for 'chat message' event from client
    socket.on('chat message', (msg) => {
        // Log the message on the server side
        console.log(`Message received from ${socket.id}: ${msg}`);

        // C. Broadcast the message to ALL other connected clients
        // 'io.emit()' sends to all, including the sender.
        // If you want to send only to others, use 'socket.broadcast.emit()'.
        // For a chat app, 'io.emit' (all clients) is usually better.
        io.emit('chat message', msg); 
        
        // Note: The frontend code handles displaying the message for the sender locally.
    });

    // D. Disconnect Event
    socket.on('disconnect', () => {
        console.log(`User disconnected: ${socket.id}`);
    });
});

// --- 5. Start the Server ---
server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
    console.log(`Ready for real-time connections...`);
});