const tasks = require("../models/taskModel");

exports.createTask = (req, res) => {
  const { title, status } = req.body;

  const newTask = {
    id: Date.now(),
    title,
    status,
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
};

exports.getTasks = (req, res) => {
  res.status(200).json(tasks);
};

exports.updateTask = (req, res) => {
  const id = Number(req.params.id);
  const { status } = req.body;

  const task = tasks.find((t) => t.id === id);

  if (!task) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  task.status = status;

  res.status(200).json(task);
};

exports.deleteTask = (req, res) => {
  const id = Number(req.params.id);

  const index = tasks.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Task not found",
    });
  }

  tasks.splice(index, 1);

  res.status(200).json({
    message: "Task deleted successfully",
  });
};