import Task from '../models/task.model.js';

// Create a new task
export const createTask = async (req, res) => {
    try {
        const task = await Task.create(req.body);

        res.status(201).json({
            message: "Task created successfully",
            data: task
        });

    } catch (error) {
        res.status(error.name === "ValidationError" ? 400 : 500).json({
            message: error.message
        });
    }
};

// get all tassk with search and filtering
export const getAllTasks = async (req, res) => {
    try {
        const { search, status, category, priority } = req.query;

        const filter = {};

        if (status) filter.status = status;
        if (category) filter.category = category;
        if (priority) filter.priority = priority;

        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } }
            ];
        }

        const tasks = await Task.find(filter);

        res.status(200).json({
            data: tasks
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
// Update a task by ID
export const updateTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            data: task
        });
    } catch (error) {
        const status = ["CastError", "ValidationError"]
            .includes(error.name) ? 400 : 500;

        res.status(status).json({
            message: error.message
        });
    }
};

// Delete a task by ID
export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        res.status(200).json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(error.name === "CastError" ? 400 : 500).json({
            message: error.message
        });
    }
};