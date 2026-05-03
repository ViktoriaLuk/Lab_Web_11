const Task = require('../models/Task');

const AppError = require('../utils/AppError');


// GET ALL TASKS

exports.getAllTasks = async (req, res, next) => {

    try {

        const tasks = await Task.find()
            .populate('createdBy', 'name email');

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });

    } catch (err) {

        next(err);

    }

};


// GET ONE TASK

exports.getTask = async (req, res, next) => {

    try {

        const task = await Task.findById(req.params.id)
            .populate('createdBy', 'name');

        if (!task) {

            return next(
                new AppError('Task not found', 404)
            );

        }

        res.status(200).json({
            success: true,
            data: task
        });

    } catch (err) {

        next(err);

    }

};


// CREATE TASK

exports.createTask = async (req, res, next) => {

    try {

        const task = await Task.create({

            ...req.body,

            createdBy: req.user._id

        });

        res.status(201).json({
            success: true,
            data: task
        });

    } catch (err) {

        next(err);

    }

};


// UPDATE TASK

exports.updateTask = async (req, res, next) => {

    try {

        const task = await Task.findByIdAndUpdate(

            req.params.id,

            req.body,

            {
                new: true,
                runValidators: true
            }

        );

        if (!task) {

            return next(
                new AppError('Task not found', 404)
            );

        }

        res.status(200).json({
            success: true,
            data: task
        });

    } catch (err) {

        next(err);

    }

};


// DELETE TASK

exports.deleteTask = async (req, res, next) => {

    try {

        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {

            return next(
                new AppError('Task not found', 404)
            );

        }

        res.status(200).json({
            success: true,
            message: 'Task deleted'
        });

    } catch (err) {

        next(err);

    }

};