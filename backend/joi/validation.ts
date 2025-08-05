import Joi from "joi";

const validation = (schema: Joi.ObjectSchema, userInput: any) => {
  const { error } = schema.validate(userInput);
  if (!error) {
    return null;
  }

  const firstError = error.details[0];
  if (!firstError) {
    return { message: "Validation error", path: "unknown" };
  }

  const { message, path } = firstError;
  return { message, path };
};

export default validation;