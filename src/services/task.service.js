import { TaskRepository } from "../repositories/task.repository.js";

export const TaskService = {
    getTasks: async () => TaskRepository.findAll(),

    getTask: async (id) => {
        return await TaskRepository.findById(id);
    },

    createTask: async (data) => {
        return await TaskRepository.create(data);
    },

    updateTask: async (id, data) => {
        return await TaskRepository.update(id, data);
    },

    deleteTask: async (id) => {
        return await TaskRepository.delete(id);
    }
};
