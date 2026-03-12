import express from "express";
import { userController } from "./user.controller";
import auth from "../../middleware/auth";

const route = express.Router();


route.get("/",auth("admin"),userController.getUsers);
route.get("/:userId",auth("admin","customer"),userController.getSingleUser);
route.put("/:userId",userController.updateUser);
route.delete("/:userId",auth("admin"),userController.deleteUser)


export const userRouter =  route;