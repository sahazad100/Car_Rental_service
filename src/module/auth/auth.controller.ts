import { Request,Response } from "express";
import { authService } from "./auth.service";

const createUser = async(req:Request,res:Response)=>{
  
  try {
    const result = await authService.createUser(req.body);
    res.status(200).json({
      success:true,
      message:"data Insert successfully"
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
    
    res.status(200).json({
      success:true,
      message:"LogIn successful"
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