const jwt = require('jsonwebtoken');

const User = require('../models/User');

const AppError = require('../utils/AppError');

const protect = async (req, res, next) => {

    try {

        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {

            return next(
                new AppError('Access denied. Token missing', 401)
            );

        }

        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await User.findById(decoded.id);

        if (!user) {

            return next(
                new AppError('User not found', 401)
            );

        }

        req.user = user;

        next();

    } catch (err) {

        next(err);

    }

};

module.exports = protect;