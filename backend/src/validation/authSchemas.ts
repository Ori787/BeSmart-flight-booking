import Joi from "joi";

export const registerSchema = Joi.object({
  firstName: Joi.string().min(2).max(50).required().messages({
    "string.min": "First name must be at least 2 characters long",
    "string.max": "First name cannot exceed 50 characters",
    "any.required": "First name is required",
  }),
  lastName: Joi.string().min(2).max(50).required().messages({
    "string.min": "Last name must be at least 2 characters long",
    "string.max": "Last name cannot exceed 50 characters",
    "any.required": "Last name is required",
  }),
  phone: Joi.string()
    .pattern(/^[\+]?[1-9][\d]{0,15}$/)
    .required()
    .messages({
      "string.pattern.base": "Please enter a valid phone number",
      "any.required": "Phone number is required",
    }),
  email: Joi.string().email().lowercase().required().messages({
    "string.email": "Please enter a valid email address",
    "any.required": "Email is required",
  }),
  password: Joi.string().min(6).required().messages({
    "string.min": "Password must be at least 6 characters long",
    "any.required": "Password is required",
  }),
  address: Joi.object({
    country: Joi.string().max(100).optional().messages({
      "string.max": "Country name cannot exceed 100 characters",
    }),
    zip: Joi.number().integer().positive().optional().messages({
      "number.base": "ZIP code must be a number",
      "number.integer": "ZIP code must be an integer",
      "number.positive": "ZIP code must be positive",
    }),
    city: Joi.string().max(100).optional().messages({
      "string.max": "City name cannot exceed 100 characters",
    }),
    street: Joi.string().max(200).optional().messages({
      "string.max": "Street name cannot exceed 200 characters",
    }),
    houseNumber: Joi.string().max(20).optional().messages({
      "string.max": "House number cannot exceed 20 characters",
    }),
  }).optional(),
  isBusiness: Joi.boolean().default(false).messages({
    "boolean.base": "isBusiness must be a boolean",
  }),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().lowercase().required().messages({
    "string.email": "Please enter a valid email address",
    "any.required": "Email is required",
  }),
  password: Joi.string().required().messages({
    "any.required": "Password is required",
  }),
});

export const refreshTokenSchema = Joi.object({
  token: Joi.string().required().messages({
    "any.required": "Token is required",
  }),
});

export const changePasswordSchema = Joi.object({
  currentPassword: Joi.string().required().messages({
    "any.required": "Current password is required",
  }),
  newPassword: Joi.string().min(6).required().messages({
    "string.min": "New password must be at least 6 characters long",
    "any.required": "New password is required",
  }),
});
