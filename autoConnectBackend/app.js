require('dotenv').config();

const path = require('path');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const rootDir = require('./utils/pathUtil');
const { get404 } = require('./controllers/error');

const authRouter = require('./routes/authRouter');
const driverRouter = require('./routes/driverRouter');
const passengerRouter = require('./routes/passengerRouter');
const profileRouter = require('./routes/profileRouter');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(rootDir, 'public')));

app.use('/auth', authRouter);
app.use('/driver', driverRouter);
app.use('/passenger', passengerRouter);
app.use('/profile', profileRouter);

app.use(get404);

const PORT = process.env.PORT;

const dbPath = process.env.MONGO_URI;

mongoose.connect(dbPath)
.then(() => {
    console.log("Database Connected Successfully");

    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
})
.catch(err => {
    console.log("Database Connection failed", err);
});