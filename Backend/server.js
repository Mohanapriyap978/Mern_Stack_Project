
const dns = require('dns');

// Configure DNS before connecting to MongoDB
dns.setServers(['8.8.8.8', '8.8.4.4']);

const dotenv = require('dotenv');
dotenv.config();
const express = require('express');

const connectDB = require('./config/db');
const egRouter = require('./routes/egRouter')
const todoRouter = require('./routes/todoRouter')
const cors = require('cors')
const helmet = require('helmet');
const errorMiddleware = require('./middleware/errorMiddleware');
const userRouter = require('./routes/userRouter')
const fileRouter = require('./routes/fileRouter');
const aiRouter = require('./routes/aiRouter');
const cookieParser = require('cookie-parser');
const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(cookieParser());

app.use(egRouter);
app.use('/todo',todoRouter);
app.use('/user',userRouter);
app.use('/file',fileRouter);
app.use('/chat',aiRouter);
// Connect MongoDB
connectDB();

app.use(errorMiddleware);


app.listen(process.env.PORT, () => {
    console.log(`Server running on http://localhost:${process.env.PORT}`);
});
