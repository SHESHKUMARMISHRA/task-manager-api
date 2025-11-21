import express from "express";
import { TaskController } from "../controllers/task.controller.js";
import { taskValidation } from "../validations/task.validation.js";
import { validate } from "../middlewares/validate.middleware.js";
import { auth } from "../middlewares/auth.middleware.js"; // import auth

const router = express.Router();

router.get("/", auth, TaskController.getTasks);
router.get("/:id", auth, TaskController.getTask);
router.post("/",auth,  validate(taskValidation.create), TaskController.createTask);
router.put("/:id",auth, validate(taskValidation.update), TaskController.updateTask);
router.delete("/:id",auth, TaskController.deleteTask);

export default router;
