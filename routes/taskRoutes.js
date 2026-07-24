const express = require("express");
const Task = require("../models/Task");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Add Task
router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
title,
priority,
category,
dueDate
}=req.body;
console.log("BODY RECEIVED:", req.body);
    if (!title) {
      return res.status(400).json({
        message: "Title is required",
      });
    }

    const task = await Task.create({

title,

priority,

category,

dueDate,

user:req.user.id

});

    await task.save();

    res.status(201).json(task);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
});

// Get All Tasks
router.get("/", authMiddleware, async (req, res) => {
  try {

    const tasks = await Task.find({
      user: req.user.id,
    });

    res.json(tasks);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }
});

// Delete Task
router.delete("/:id", authMiddleware, async (req, res) => {

  try {

    const task = await Task.findById(req.params.id);

    if (!task) {

      return res.status(404).json({
        message: "Task not found",
      });

    }

    if (task.user.toString() !== req.user.id) {

      return res.status(401).json({
        message: "Unauthorized",
      });

    }

    await task.deleteOne();

    res.json({
      message: "Task Deleted",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }

});

// Toggle Complete
router.put("/:id", authMiddleware, async (req, res) => {

  try {

    const task = await Task.findById(req.params.id);

    if (!task) {

      return res.status(404).json({
        message: "Task not found",
      });

    }

    if (task.user.toString() !== req.user.id) {

      return res.status(401).json({
        message: "Unauthorized",
      });

    }

    task.completed = !task.completed;

    await task.save();

    res.json(task);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });

  }

});

module.exports = router;