import express, { NextFunction,Request,Response } from "express";
import  Jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config";


const auth = (...roles:string[])=>{
  return (req:Request,res:Response,next:NextFunction)=>{
    try {
      const token = req.headers.authorization;
      
      if(!token){
        return res.status(402).json({
          message:"You are not allowed!"
        })
      }

      const decoded = Jwt.verify(token,config.JWT_secret) as JwtPayload;
      console.log({decoded});
      req.user = decoded ;

        if(roles.length && !roles.includes(decoded.role)){
          return res.status(500).json({
            error: "unauthorized!!!"
            
          })
        }
      next();
    } catch (error:any) {
      success:false;
      message:error.message;

    }
  }
}

export default auth;