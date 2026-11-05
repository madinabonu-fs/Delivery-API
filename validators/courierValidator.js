const { z } = require('zod')

const courierSchema = z.object({
  fullname: z.string({ required_error: "Fullname is required!"}).trim().min(1, "Fullname cannot be empty"),

  email: z.string({ required_error: "Email is required!"}).trim().email("Invalid email format"),

  phone: z.string({ required_error: "Phone is required!"}).trim().min(1, "Phone cannot be empty"),

  vehicle: z.string({ required_error: "Vehicle is required!"}).trim().min(1, "Vehicle cannot be empty")

}).strict()

module.exports = {courierSchema}
