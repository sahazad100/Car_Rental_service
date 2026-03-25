import bcrypt from 'bcrypt';
import { pool } from '../../config/db';

const getUsers = async()=>{
  const result =await pool.query(`SELECT* FROM users`);
  return result;
}

const getSingleUser = async(id:string)=>{
  const result = await pool.query(`SELECT *FROM users WHERE id = $1 `,[id])
  
  return result;
}

const updateUser = async(name:string,email:string,id:string)=>{
  const result = pool.query(`UPDATE users SET name = $1,email = $2 WHERE id = $3 RETURNING*`,[name,email,id]);
  return result;
}

const deleteUser = async(id:string)=>{
  const hasBooking = await pool.query(`SELECT * FROM bookings WHERE customer_id=$1 AND status='active'`,[id]);
  
  if (hasBooking.rows.length > 0) {
      throw new Error("Cannot delete user with active bookings");
  }
  const result =await pool.query(`DELETE FROM  users WHERE id = $1 RETURNING*`,[id]);
  return result;
}


export const userService = {

  getUsers,
  getSingleUser,
  updateUser,
  deleteUser,
  
}