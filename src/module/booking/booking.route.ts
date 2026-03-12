import express from "express";
import { bookingController } from "./booking.controller";
import auth from "../../middleware/auth";

const route = express.Router();

route.post("/",auth("customer","admin"),bookingController.createBooking);
route.get("/",auth("admin","customer"),bookingController.getBookingInfo);
route.put("/:bookingId",auth("admin","customer"),bookingController.UpdateBookings);

export const bookingRoute = route;

