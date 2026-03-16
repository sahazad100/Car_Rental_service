import { Request,Response } from "express";
import { authService } from "./auth.service";

const createUser = async(req:Request,res:Response)=>{
  
  try {
    const result = await authService.createUser(req.body);
    const {password, ...rest}  = result.rows[0];
    res.status(201).json({
      success:true,
      message:"User registered successfully",
      data: rest
    })
  } catch (error:any) {
    res.status(500).json({
      success:false,
      message:error.message,
    })
  }
};


const logInUser = async(req:Request,res:Response)=>{
  const {email,password} = req.body;

  try {
    const result = await authService.logInUser(email,password);
    console.log(result);

    const {password:_, ...user} = result.user
    
    res.status(200).json({
      success:true,
      message:"Login successful",
      data: {
        Token:result.token,
        User:user
      }
    })
  } catch (error:any) {
    res.status(404).json({
      success:false,
      message:error.message
    })
  }
}

export const authController = {
  logInUser,
  createUser,
}