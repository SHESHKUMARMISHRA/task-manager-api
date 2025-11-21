import { TaskService } from "../services/task.service.js";
import { successResponse } from "../utils/api.response.js";

export const TaskController = {
    getTasks: async (req, res, next) => {
        try {
            const tasks = await TaskService.getTasks();
            return successResponse(res, tasks);
        } catch (err) {
            next(err);
        }
    },

    getTask: async (req, res, next) => {
        try {
            const task = await TaskService.getTask(req.params.id);
            if (!task) return next({ status: 404, message: "Task not found" });
            return successResponse(res, task);
        } catch (err) {
            next(err);
        }
    },

    createTask: async (req, res, next) => {
        try {
            const task = await TaskService.createTask(req.body);
            return successResponse(res, task, 201);
        } catch (err) {
            next(err);
        }
    },

    updateTask: async (req, res, next) => {
        try {
            const task = await TaskService.updateTask(req.params.id, req.body);
            return successResponse(res, task);
        } catch (err) {
            next(err);
        }
    },

    deleteTask: async (req, res, next) => {
        try {
            await TaskService.deleteTask(req.params.id);
            return successResponse(res, { deleted: true });
        } catch (err) {
            next(err);
        }
    }
};
