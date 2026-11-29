import joi from 'joi';

export const createBookSchema = joi.object({
  author: joi.string().required(),
  title: joi.string().required(),
  genre: joi.string().required(),
  price: joi.number().required(),
  pub_date: joi.string().required(),
  review: joi.string().required()
});

export const updateBookSchema = joi.object({
  author: joi.string().optional(),
  title: joi.string().optional(),
  genre: joi.string().optional(),
  price: joi.number().optional(),
  pub_date: joi.string().optional(),
  review: joi.string().optional()
}).min(1);
