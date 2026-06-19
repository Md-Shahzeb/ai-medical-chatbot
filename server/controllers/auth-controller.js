const User = require("../models/user-model");
const bcrypt = require("bcryptjs");



const home = async (req, res) => {
   
    try {
        res.status(200)
        .send(
            "welcome to the mern "
        );

    } catch (error) {
            console.log(error);
    }

};

const register = async (req, res, next) => {
    try {
        const { fullname, email, phone, password, confirmpassword } = req.body;

        if (!fullname || !email || !password || !confirmpassword) {
            return res.status(400).json({
                msg: "All fields are required",
            });
        }

        if (password !== confirmpassword) {
            return res.status(400).json({
                msg: "Passwords do not match",
            });
        }

        const userExist = await User.findOne({ email });

        if (userExist) {
            return res.status(400).json({
                msg: "Email already exists",
            });
        }

        const userCreated = await User.create({
            fullname,
            email,
            password,
            confirmpassword,
        });

        res.status(201).json({
            msg: "Registration Successful",
            token: await userCreated.generateToken(),
            userId: userCreated._id.toString(),
        });

    } catch (error) {
       
        next(error);
    }
};

// user login logic

const login = async (req, res) => {
    try {
            const { email, password } = req.body;


            const userExist = await User.findOne({ email });
            console.log(userExist);

            if (!userExist) {
                return res.status(400).json({ message: "Invalid Credentials" });
            }
            const user = await userExist.comparePassword(password);

            if(user) {
                res.status(200).json({
                    msg: "login Successful",
                    token: await userExist.generateToken(),
                    userId: userExist._id.toString(),
                });
            } else {
                res.status(401).json({ messsage: "Invalid email or password "});
            }

    } catch (error) {
        res.status(500).json("internal server error");
    }
};




module.exports = { home, register, login }; 