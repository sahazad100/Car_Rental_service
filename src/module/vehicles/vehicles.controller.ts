import { Request,Response } from "express"
import { vehicleService } from "./vehicles.service"

const addVehicles = async(req:Request,res:Response)=>{

  try {
    const result = await vehicleService.addVehicles(req.body);
    if (result.rowCount === 0) {
    res.status(400).json({
    success: false,
    message: "Add vehicle failed!",
  });
}else{
  res.status(201).json({
    success:true,
    message:"Vehicle created successfully",
    data:result.rows[0]
  })
}
  } catch (error:any) {
    res.status(500).json({
      success:false,
      message:error.message
    })
  }
};

const getVehicles = async(req:Request,res:Response)=>{
  try {
    const result = await vehicleService.getVehicles();

    if(result.rows.length === 0){
      res.status(200).json({
        success:true,
        message:"No vehicles found",
        data:result.rows
      })
    }
    
    res.status(200).json({
      success:true,
      message:"Vehicles retrieved successfully",
      data:result.rows
    })
  } catch (error:any) {
    res.status(404).json({
      success:false,
      message:error.message
    })
  }

}


const getSingleVehicles = async(req:Request,res:Response)=>{
  try {
    const result = await vehicleService.getSingleVehicles(req.params.vehiclesId as string);
    if(result.rows.length === 0){
      return res.status(404).json({
        message:"Vehicles not find!"
      })
    }else{
      res.status(200).json({
        success:true,
        message:"Successfull",
        data:result.rows[0]
      })
    }
  } catch (error:any) {
    res.status(404).json({
      success:false,
      message:error.message
    })
  }
};

const deleteVehicles = async(req:Request,res:Response)=>{
  try {
    const result = await vehicleService.deleteVehicles(req.params.vehiclesId as string);

    if(result.rowCount === 0){
      return res.status(404).json({
        success:false,
        message:"user not found!"
      })
    }
    res.status(200).json({
      success:true,
      message:"delete successfull"
    });

  } catch (error:any) {
    res.status(500).json({
      success:false,
      message:error.message
    })
  }
};


const updateVehicles = async(req:Request,res:Response)=>{
  const { daily_rent_price,availability_status } = req.body;
  
  try {
    const result = await vehicleService.updateVehicles(daily_rent_price,availability_status,req.params.vehiclesId as string);
    console.log(result)

    if(result.rowCount === 0){
      return res.status(500).json({
        success:false,
        message:"Vehicle no find!"
      })
    }
    res.status(200).json({
      success:true,
      message: "Vehicle update successfull!",
      newData:result.rows[0]
    })
  } catch (error:any) {
    res.status(500).json({
      success:false,
      message:error.message
    })
  }
}
export const vehiclesController = {
  addVehicles,
  getVehicles,
  getSingleVehicles,
  deleteVehicles,
  updateVehicles,
}
 

