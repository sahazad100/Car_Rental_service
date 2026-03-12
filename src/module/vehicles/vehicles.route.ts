import express from "express";
import { vehiclesController } from "./vehicles.controller";
import auth from "../../middleware/auth";

const route = express.Router();



route.post("/",auth("admin"),vehiclesController.addVehicles);
route.get("/",auth("admin","customer"),vehiclesController.getVehicles);
route.get("/:vehiclesId",auth("admin","customer"),vehiclesController.getSingleVehicles);
route.delete("/:vehiclesId",auth("admin"),vehiclesController.deleteVehicles);
route.put("/:vehiclesId",auth("admin"),vehiclesController.updateVehicles)

export const vehiclesRoute = route;

