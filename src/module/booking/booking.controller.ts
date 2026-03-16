import {Request,Response} from "express"
import { bookingService } from "./booking.service"

const createBooking = async(req:Request,res:Response) =>{
  
  try {
    
    const result = await bookingService.createBooking(req.body);

    res.status(201).json({
      success:true,
      message:"Booking created successfully",
      data:result
    })
    
  } catch (error:any) {
    res.status(500).json({
      success:false,
      message:error.message
    })
  }
}



const getBookingInfo = async(req:Request,res:Response)=>{
  try {
    const result = await bookingService.getBookingInfo(req.user);
    console.log(result);
    if(result.length === 0){
      return res.status(404).json({
        success:false,
        message:"No booking found",
        data:[]
      })
    }
    res.status(200).json({
      success:true,
      message:"Your bookings retrieved successfully done",
      data: result 
    })
  } catch (error:any) {
    res.status(500).json({
      success:false,
      message:error.message
    })
    
  }

}

const UpdateBookings = async(req:Request,res:Response)=>{
  try {
    
    const result = await bookingService.UpdateBookings(req.user,req.params.bookingId as string);

    res.status(200).json({
      success:true,
      message:"Booking cancelled successfully",
      updateData: result
    });

  } catch (error:any) {
    res.status(500).json({
      success:false,
      message:error.message
    })
    
  }
}
export const bookingController = {
  createBooking,
  getBookingInfo,
  UpdateBookings,
}