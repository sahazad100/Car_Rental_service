import config from "../../config";
import { pool } from "../../config/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


const createUser = async(payload:Record<string,unknown>)=>{
  const {name,email,password,phone,role} = payload;
  const hasPassword =await bcrypt.hash(password as string,10);

  const result = await pool.query(`INSERT INTO users(name,email,password,phone,role) VALUES($1, $2, $3, $4, $5) RETURNING *`,[name,email,hasPassword,phone,role]);

  return result;
};

const logInUser = async(email:string,password:string)=>{
  const result =await pool.query(`SELECT *FROM users WHERE email = $1`,[email]);

 
  if(result.rows.length === 0){
    throw new Error("Invalid email! insert valied email please");
  }

  const user = result.rows[0];
  

  const match = await bcrypt.compare(password,user.password);

  if(!match){
    throw new Error("Worng password");
  }

  const secret = config.JWT_secret as string;
  const token = jwt.sign({id:user.id,name:user.name,role:user.role,email:user.email},secret,{
    expiresIn:"7d"
  });
  console.log({token});
  return {token,user}
};

export const authService = {
  logInUser,
  createUser,
}