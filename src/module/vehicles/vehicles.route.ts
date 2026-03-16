import express from "express";
import { vehiclesController } from "./vehicles.controller";
import auth from "../../middleware/auth";

const route = express.Router();



route.post("/",auth("admin"),vehiclesController.addVehicles);
route.get("/",vehiclesController.getVehicles);
route.get("/:vehiclesId",vehiclesController.getSingleVehicles);
route.delete("/:vehiclesId",auth("admin"),vehiclesController.deleteVehicles);
route.put("/:vehiclesId",auth("admin"),vehiclesController.updateVehicles)

export const vehiclesRoute = route;

