const express = require('express');
const router = express.Router();

const blogModel = require('../Model/blogModel');

// Create Task
router.post('/', async (req, res) => {
    try {
        const { title, description, priority, dueDate } = req.body;

        if (!title) {
            return res.status(400).json({
                success: false,
                message: 'Task title is required'
            });
        }

        const task = await blogModel.create({
            title,
            description,
            priority,
            dueDate
        });

        res.status(201).json({
            success: true,
            message: 'Task created successfully',
            task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to create task',
            error: error.message
        });
    }
});

router.get('/', async (req, res) => {
    try {
        const tasks = await blogModel.find();   

        res.status(200).json({
            success: true,
            message: 'Tasks retrieved successfully',
            tasks
        }); 

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve tasks',
            error: error.message
        });
    }
} );

router.get('/:id', async (req, res) => {
    try {
        const task = await blogModel.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Task retrieved successfully',
            task
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to retrieve task',
            error: error.message
        });
    }   
});

router.put('/:id', async (req, res) => {
    try {
        const { title, description, completed, priority, dueDate } = req.body;  

        const task = await blogModel.findByIdAndUpdate(
            req.params.id,
            { title, description, completed, priority, dueDate },
            { new: true }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Task updated successfully',
            task
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to update task',   
            error: error.message
        });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const task = await blogModel.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Task not found'
            });
        }
        
        res.status(200).json({
            success: true,
            message: 'Task deleted successfully'
        });
    }   
    catch (error) {
        res.status(500).json({
            success: false,
            message: 'Failed to delete task',
            error: error.message
        });
    }
});
        


module.exports = router;