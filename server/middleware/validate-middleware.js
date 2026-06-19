// const validate = (schema) => async (req, res, next) => {
//     try {
//         const parsedBody = await schema.parseAsync(req.body);

//         req.body = parsedBody;
//         next();
//     } catch (error) {

//         const message = error.errors[0].message;
//         console.log(message);
//          res.status(400).json({
//       msg: "validation failed"
//         });
//     }
// };

// module.exports = validate;
const validate = (schema) => async (req, res, next) => {
    try {
        const parsedBody = await schema.parseAsync(req.body);

        req.body = parsedBody;
        next();
    } catch (err) {
        console.log("Validation Error:", err);

        const error = {
            status: 422,
            message: "Fill the input properly",
            extraDetails: err?.issues?.[0]?.message || "Validation failed",
        };

        next(error);
    }
};

module.exports = validate;