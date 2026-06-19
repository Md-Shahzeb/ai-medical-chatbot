// const { z } = require("zod");

// const signupSchema = z.object({
//   fullname: z
//     .string({ required_error: "Name is required" })
//     .trim()
//     .min(3, { message: "Name must be at least 3 characters." })
//     .max(255, { message: "Name must not be more than 255 characters." }),

//   email: z
//     .string({ required_error: "Email is required" })
//     .trim()
//     .email({ message: "Please enter a valid email address." })
//     .max(255, { message: "Email must not be more than 255 characters." }),

//   password: z
//     .string({ required_error: "Password is required" })
//     .trim()
//     .min(7, { message: "Password must be at least 7 characters." })
//     .max(255, { message: "Password must not be more than 255 characters." }),
// });


// module.exports = signupSchema;

const { z } = require("zod");

const signupSchema = z
  .object({
    fullname: z.string().min(3),
    email: z.string().email(),
    password: z.string().min(7),
    confirmpassword: z.string().min(7),
  })
  .refine((data) => data.password === data.confirmpassword, {
    message: "Passwords do not match",
    path: ["confirmpassword"],
  });

module.exports = signupSchema;