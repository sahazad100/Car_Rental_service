import express, {Request,Response} from "express";
import { initDB, pool } from "./config/db";
import { userRouter } from "./module/users/user.route";
import { authRoutes } from "./module/auth/auth.route";
import { vehiclesRoute } from "./module/vehicles/vehicles.route";
import { bookingRoute } from "./module/booking/booking.route";

const port = 5000;

const app = express();
app.use(express.json());

initDB();



app.use("/api/v1/users",userRouter);
app.use("/api/v1/auth",authRoutes);
app.use("/api/v1/vehicles",vehiclesRoute);
app.use("/api/v1/bookings",bookingRoute);

app.get("/", (req:Request,res:Response)=>{
  res.status(200).json({
    success:true,
    message:"wellcome to express "
  })
})

app.listen(port,()=>{
  console.log(`app is running on port:${port}`);
})
 

