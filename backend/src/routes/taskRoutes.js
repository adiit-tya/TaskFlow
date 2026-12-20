const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const {
  createTask,
  getTasks,
  getTaskStats,
  getTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const router = express.Router();

router.use(protect);
router.route("/").post(createTask).get(getTasks);
router.get("/stats", getTaskStats);
router.route("/:id").get(getTask).put(updateTask).delete(deleteTask);

module.exports = router;
