const { z } = require('zod')

const orderSchema = z.object({
  customerName: z.string({ required_error: "Customer name is required!"}).trim().min(1, "Customer name cannot be empty"),

  address: z.string({ required_error: "Address is required!"}).trim().min(1, "Address cannot be empty"),

  price: z.number({ required_error: "Price is required!"}).positive("Price must be greater than 0"),

  status: z.enum(['pending','on_the_way','delivered','cancelled']).optional(),

  isPaid: z.boolean().optional(),

  courier: z.string({ required_error: "Courier ID is required!"})

}).strict()

module.exports = {orderSchema}
