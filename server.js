require('dotenv').config();

const express = require('express');

const mongoose = require('mongoose');

const authRoutes = require('./routes/authRoutes');

const taskRoutes = require('./routes/taskRoutes');

const AppError = require('./utils/AppError');

const app = express();

app.use(express.json());


// ROUTES

app.use('/api/auth', authRoutes);

app.use('/api/tasks', taskRoutes);


// DATABASE

mongoose.connect(process.env.MONGO_URI)

    .then(() => {

        console.log('MongoDB connected');

        app.listen(process.env.PORT || 3000, () => {

            console.log(
                `Server running on port ${process.env.PORT}`
            );

        });

    })

    .catch((err) => {

        console.log(err);

    });


// 404 HANDLER

app.use((req, res, next) => {

    next(
        new AppError(
            `Route ${req.originalUrl} not found`,
            404
        )
    );

});


// GLOBAL ERROR HANDLER

app.use((err, req, res, next) => {

    const statusCode = err.statusCode || 500;

    const message = err.isOperational
        ? err.message
        : 'Internal server error';

    res.status(statusCode).json({

        success: false,

        message

    });

});