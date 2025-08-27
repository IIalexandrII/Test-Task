import Joi from 'joi';

import { IGetBlockUserQuery, ILoginRequest, IRegisterRequest } from '../config/types';

const registerSchema: Joi.ObjectSchema<IRegisterRequest> = Joi.object({
   name: Joi.string().min(1).max(20).required()
      .messages({
         'string.empty': "name is required"
      }),
   surname: Joi.string().min(1).max(20).required()
      .messages({
         'string.empty': "surname is required"
      }),
   patronymic: Joi.string().max(30).optional(),
   birthDate: Joi.date().iso().max('now').required()
      .messages({
         'date.format': "Incorrect date format YYYY-MM-DD",
         'date.base': "birthDate must be a valid date YYYY-MM-DD",
         'date.max' : "Incorrect date",
         'any.required': "birthDate is required"
      }),
   email: Joi.string().email().required()
      .messages({
         'string.email': "Incorrect email format",
         'any.required': "email is required"
      }),
   password: Joi.string().required()
      .messages({
         'any.required': "password is required"
      })
});

const loginSchema: Joi.ObjectSchema<ILoginRequest> = Joi.object({
   email: Joi.string().email({ tlds: { allow: false } }).required()
      .messages({
         'string.email': "Incorrect email format",
         'any.required': "email is required"
      }),
   password: Joi.string().required()
      .messages({
         'any.required': "password is required"
      })
});

const blockUserSchema: Joi.ObjectSchema<IGetBlockUserQuery> = Joi.object({
  id: Joi.string().pattern(/^\d+$/).required()
   .messages({
      "string.empty": "id is required",
      "string.pattern.base": "id must be an integer"
   }),

  isBlock: Joi.boolean().truthy("true").falsy("false").required()
   .messages({
      "any.required": "isBlock is required",
      "boolean.base": "isBlock must be true or false"
   })
});

export default {registerSchema, loginSchema, blockUserSchema};