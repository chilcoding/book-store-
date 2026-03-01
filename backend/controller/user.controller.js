import { User } from "../model/user.model.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export const register = async (req, res) => {
    try {
        const { fullname, email, password } = req.body;

        if (!fullname || !email || !password) {
            return res.status(400).json({
                success: false,
                message: !fullname
                    ? "Full name is required"
                    : !email
                        ? "Email is required"
                        : "Password is required"
            });
        }


        const exitingUser = await User.findOne({email})
        if(exitingUser){
            return res.status(400).json({
                success: false,
                message: `User already exit with this email ${email}`
            });
        }

        const hashPassword  =await bcrypt.hash(password,10)

        const newUser = await User.create({
            fullname,email,password:hashPassword
        })

        return res.status(201).json({
            success: true,
            message: 'Account created successfully',
            newUser
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message:error.message
        });

    }
}



export const login = async (req, res) => {
    try {

        const {email,password} = req.body

        if(!email || !password){
            return res.status(400).json({
                success: false,
                message: !email ? "Email is required" :"Password is required"
            });
        }

        const isExitingUser = await User.findOne({email})
        if(!isExitingUser){
            return res.status(404).json({
                success: false,
                message: 'This email is not registered'
            });
        }


        const isMatchPassword = await bcrypt.compare(password,isExitingUser.password)
        if(!isMatchPassword){
            return res.status(400).json({
                success: false,
                message: 'Password is incorrect'
            });
        }

        const token = jwt.sign({id:isExitingUser._id},process.env.JWT_SECRET,{expiresIn:"1d"})

        return res.cookie("token",token,{
            httpOnly:true,
            sameSite:"strict",
            maxAge:24*60*60*1000
            
        }).status(201).json({
            success:true,
            message:`Hello ${isExitingUser.fullname} welcome to our book store`
        })
        
    } catch (error) {
        return res.status(500).json({
            success: false,
            message:error.message
        });
    }
};



export const logout = async (req, res) => {
  try {

    res.clearCookie("token", {
      httpOnly: true,
      sameSite: "strict",
    });

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};