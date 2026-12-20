const mongoose = require("mongoose");
const Task = require("../models/Task");

const priorities = ["Low", "Medium", "High"];
const statuses = ["Pending", "In Progress", "Completed"];
const editableFields = ["title", "description", "priority", "status", "dueDate"];

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const validateId = (id, res) => {
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ message: "Invalid task ID" });
    return false;
  }
  return true;
};

const createTask = async (req, res, next) => {
  try {
    const { title, description, priority, status, dueDate } = req.body || {};
    const task = await Task.create({
      user: req.user._id,
      title,
      description,
      priority,
      status,
      dueDate,
    });

    return res.status(201).json(task);
  } catch (error) {
    return next(error);
  }
};

const getTasks = async (req, res, next) => {
  try {
    const { search, priority, status } = req.query;
    if (priority !== undefined && !priorities.includes(priority)) {
      return res.status(400).json({ message: "Invalid priority value" });
    }
    if (status !== undefined && !statuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const filter = { user: req.user._id };
    if (priority !== undefined) filter.priority = priority;
    if (status !== undefined) filter.status = status;
    if (search) {
      const searchRegex = new RegExp(escapeRegex(search), "i");
      filter.$or = [{ title: searchRegex }, { description: searchRegex }];
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    return res.json(tasks);
  } catch (error) {
    return next(error);
  }
};

const getTaskStats = async (req, res, next) => {
  try {
    const user = req.user._id;
    const [total, pending, inProgress, completed] = await Promise.all([
      Task.countDocuments({ user }),
      Task.countDocuments({ user, status: "Pending" }),
      Task.countDocuments({ user, status: "In Progress" }),
      Task.countDocuments({ user, status: "Completed" }),
    ]);

    return res.json({ total, pending, inProgress, completed });
  } catch (error) {
    return next(error);
  }
};

const getTask = async (req, res, next) => {
  if (!validateId(req.params.id, res)) return;

  try {
    const task = await Task.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!task) return res.status(404).json({ message: "Task not found" });
    return res.json(task);
  } catch (error) {
    return next(error);
  }
};

const updateTask = async (req, res, next) => {
  if (!validateId(req.params.id, res)) return;

  try {
    const updates = {};
    const body = req.body || {};
    for (const field of editableFields) {
      if (Object.hasOwn(body, field)) updates[field] = body[field];
    }

    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      updates,
      { new: true, runValidators: true }
    );
    if (!task) return res.status(404).json({ message: "Task not found" });
    return res.json(task);
  } catch (error) {
    return next(error);
  }
};

const deleteTask = async (req, res, next) => {
  if (!validateId(req.params.id, res)) return;

  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!task) return res.status(404).json({ message: "Task not found" });
    return res.json({ message: "Task deleted successfully" });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createTask,
  getTasks,
  getTaskStats,
  getTask,
  updateTask,
  deleteTask,
};
