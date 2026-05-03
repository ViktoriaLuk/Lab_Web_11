const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const User = require('../models/User');


// Генерація JWT

const generateToken = (id, role) => {

    return jwt.sign(
        { id, role },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN
        }
    );

};


// REGISTER

exports.register = async (req, res) => {

    try {

        const {
            name,
            email,
            password,
            confirmPassword
        } = req.body;

        // Перевірка полів

        if (!name || !email || !password || !confirmPassword) {

            return res.status(400).json({
                success: false,
                message: 'All fields are required'
            });

        }

        // Перевірка паролів

        if (password !== confirmPassword) {

            return res.status(400).json({
                success: false,
                message: 'Passwords do not match'
            });

        }

        // Перевірка email

        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.status(409).json({
                success: false,
                message: 'User with this email already exists'
            });

        }

        // Хешування пароля

        const hashedPassword = await bcrypt.hash(password, 10);

        // Створення користувача

        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        // Відповідь

        res.status(201).json({
            success: true,
            message: 'Registration successful',
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};


// LOGIN

exports.login = async (req, res) => {

    try {

        const { email, password } = req.body;

        // Перевірка полів

        if (!email || !password) {

            return res.status(400).json({
                success: false,
                message: 'Enter email and password'
            });

        }

        // Пошук користувача

        const user = await User.findOne({ email }).select('+password');

        if (!user) {

            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });

        }

        // Перевірка пароля

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {

            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });

        }

        // Генерація токена

        const token = generateToken(user._id, user.role);

        // Відповідь

        res.status(200).json({
            success: true,
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};


// GET ME

exports.getMe = async (req, res) => {

    try {

        const user = await User.findById(req.user.id);

        res.status(200).json({
            success: true,
            user
        });

    } catch (err) {

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};