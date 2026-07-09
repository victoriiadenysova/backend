const Joi = require('joi');

const createReviewSchema = Joi.object({
  author: Joi.string().required().messages({
    'any.required': 'Author is required',
    'string.empty': 'Author cannot be empty',
  }),
  text: Joi.string().required().messages({
    'any.required': 'Text is required',
    'string.empty': 'Text cannot be empty',
  }),
});

module.exports = {
  createReviewSchema,
};
