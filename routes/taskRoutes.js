const express = require('express');

const router = express.Router();

const protect = require('../middleware/protect');

const restrictTo = require('../middleware/restrictTo');

const {

    getAllTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask

} = require('../controllers/taskController');


// PUBLIC ROUTES

router.get('/', getAllTasks);

router.get('/:id', getTask);


// AUTHORIZED USERS

router.post('/', protect, createTask);

router.put('/:id', protect, updateTask);


// ADMIN ONLY

router.delete(
    '/:id',
    protect,
    restrictTo('admin'),
    deleteTask
);

module.exports = router;