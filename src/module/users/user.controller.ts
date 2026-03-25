import { Request,Response } from "express";
import { pool } from "../../config/db";
import { userService } from "./user.service";


const getUsers = async(req:Request,res:Response)=>{
  try {
      const result = await userService.getUsers();
      const resutl1 = result.rows.map(({password,created_at,...rest})=>{
        return rest;
      })
      
      res.status(200).json({
        success: true,
        message: "Users retrieved successfully",
        data: resutl1
      })
  } catch (error:any) {
    res.status(500).json({
      success:false,
      message: error.message,
    })
  }
};

const getSingleUser = async(req:Request,res:Response)=>{
  try {
    const result = await userService.getSingleUser(req.params.userId as string);

    if(result.rows.length === 0){
      res.status(404).json({
        success:false,
        message:"Cannot find user! Sorry"
      })
    }else{
      res.status(200).json({
        success:true,
        message:"Successful!",
        data: result.rows,
      })
    }
  } catch (error:any) {
    res.status(500).json({
      success:false,
      message:error.message,
    })
  }
};

const updateUser = async(req:Request,res:Response)=>{
  const {name,email} = req.body;
  try {
    const result = await userService.updateUser(name,email,req.params.userId as string);
    if(result.rows.length === 0){
      res.status(404).json({
      message: "User not find"
    })
  }
  else{
      res.status(201).json({
      success:true,
      message:"User updated successfully",
      new_data: result.rows[0]
    })
  }
  } catch (error:any) {
      res.status(500).json({
      success:false,
      message:error.message,
    })
  }
}


const deleteUser = async(req:Request,res:Response)=>{
 
  try {
    const result = await userService.deleteUser(req.params.userId as string);

    

    if(result.rowCount === 0){
      return res.status(402).json({
        message:"User not find"
      })
    }

    

    res.status(200).json({
      success:true,
      message:"user delete successful"
    })
  } catch (err:any) {
    res.status(500).json({
      success:false,
      message:err.message
    })
  }
 
} 
export const userController = {

  getUsers,
  getSingleUser,
  updateUser,
  deleteUser,
}