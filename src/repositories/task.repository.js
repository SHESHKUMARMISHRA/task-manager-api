import { Task } from "../models/task.model.js";

export const TaskRepository = {
    findAll: () => Task.find(),
    findById: (id) => Task.findById(id),
    create: (data) => Task.create(data),
    update: (id, data) => Task.findByIdAndUpdate(id, data, { new: true }),
    delete: (id) => Task.findByIdAndDelete(id)
};
