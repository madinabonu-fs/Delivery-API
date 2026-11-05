const { z } = require('zod')


const registerSchema = z.object({
  fullname: z.string({ required_error: "Fullname is required!"}).trim().min(1, "Fullname cannot be empty"),

  email: z.string({ required_error: "Email is required!"}).trim().email("Invalid email format"),

  password: z.string({ required_error: "Password is required!"}).min(6, "Password must be at least 6 characters long")

}).strict()

const loginSchema = z.object({
  email: z.string({ required_error: "Email is required!"}).trim().email("Invalid email format"),

  password: z.string({ required_error: "Password is required!"}).min(1, "Password cannot be empty")
}).strict()

module.exports = {registerSchema,loginSchema}
