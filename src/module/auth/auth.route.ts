import express from "express"
import { authController } from "./auth.controller"

const route = express.Router()

route.post("/signin",authController.logInUser);
route.post("/signup",authController.createUser);

export const authRoutes = route;