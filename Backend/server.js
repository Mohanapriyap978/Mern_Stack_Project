
const dns = require('dns');

// Configure DNS before connecting to MongoDB
dns.setServers(['8.8.8.8', '8.8.4.4']);

const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const egRouter = require('./routes/egRouter')
const todoRouter = require('./routes/todoRouter')
const app = express();
dotenv.config();
app.use(express.json());
app.use(egRouter);
app.use('/todo',todoRouter);

// Connect MongoDB
connectDB();

app.listen(process.env.PORT, () => {
    console.log(`Server running on http://localhost:${process.env.PORT}`);
});
