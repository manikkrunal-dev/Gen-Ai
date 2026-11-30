const express = require('express');
const cookieParser = require('cookie-parser');
const { globalLimiter } = require("./middlewares/rateLimit.middleware")
const cors = require('cors');


const app = express();

app.set("trust proxy", 1)
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: ['http://localhost:5173','https://gen-ai-inky.vercel.app'],
    credentials: true,
  }),
);
app.use(globalLimiter)

/* require all the routes here */
const authRouter = require('./routes/auth.routes');
const interviewRouter = require('./routes/interview.routes')

/* using all the routes here */
app.use('/api/auth', authRouter);
app.use('/api/interview',interviewRouter);

module.exports = app;
