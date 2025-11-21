import Joi from "joi";

export const taskValidation = {
    create: Joi.object({
        title: Joi.string().required(),
        description: Joi.string().allow(""),
        completed: Joi.boolean()
    }),
    update: Joi.object({
        title: Joi.string(),
        description: Joi.string(),
        completed: Joi.boolean()
    })
};
