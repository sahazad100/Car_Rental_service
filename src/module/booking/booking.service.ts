import { pool } from "../../config/db";




const createBooking = async(payload:Record<string,any>)=>{
  
  const {customer_id,vehicle_id,rent_start_date,rent_end_date} = payload;

  const vehicle = await pool.query(`SELECT *FROM vehicles WHERE id = $1`,[vehicle_id]);
  
  if(vehicle.rows.length === 0) {
    throw new Error("Vehicle not found");
  }

  if(vehicle.rows[0].availability_status !== "available"){
    throw new Error("Vehicle is not available");
  }

  const startDate = new Date(rent_start_date);
  const endDate = new Date(rent_end_date);
  

  const diffTime = Math.abs(endDate.getTime() - startDate.getTime()) ;
  const duration = Math.ceil(diffTime / (1000 * 60 * 60 * 24));


  const total_price = vehicle.rows[0].daily_rent_price*duration ;
 
  const result = await pool.query(`INSERT INTO bookings (customer_id,vehicle_id,rent_start_date,rent_end_date,total_price,status) VALUES($1, $2, $3, $4, $5, $6)RETURNING*`,[customer_id,vehicle_id,rent_start_date,rent_end_date,total_price,"active"]);
  
  const updateVehicles =  await pool.query(`UPDATE vehicles SET availability_status = $1 WHERE id = $2`,["booked",vehicle_id]);

  // console.log("hello")
  const formatDate = (date: Date) => {
  return new Date(date).toISOString().split("T")[0];
};

const { rent_start_date:s_date, rent_end_date:e_date, ...rest } = result.rows[0];


  const responseData = {
  ...rest,
  rent_start_date: formatDate(s_date),
  rent_end_date: formatDate(e_date),
  vehicle: {
    vehicle_name: vehicle.rows[0].vehicle_name,
    daily_rent_price: Number(vehicle.rows[0].daily_rent_price)
  }
  }

  return responseData;
};


const getBookingInfo = async(user:any)=>{
  const today = new Date();
  
  if(user.role === "admin"){
    const bookings = await pool.query(`SELECT *FROM bookings`);
    console.log(bookings.rows)
    
    const enriched = [];

    for(const b of bookings.rows){
      

      const endDate = new Date(b.rent_end_date);

      if(b.status === "active" && today>endDate){

        await pool.query(`UPDATE bookings SET status = 'return'  WHERE id = $1`,[b.id]);
        await pool.query(`UPDATE vehicles SET availability_status = 'available' WHERE id = $1`,[b.vehicle_id]);
        b.status = 'return';
      }

      const customer = await pool.query(`SELECT name,email FROM users WHERE id = $1`,[b.customer_id]);

      const vehicle = await pool.query(`SELECT vehicle_name,registration_number FROM vehicles WHERE id = $1`,[b.vehicle_id]);

      enriched.push({
        ...b,
        customer:customer.rows[0],
        vehicle:vehicle.rows[0]
      });
    }
    return enriched;
  };

  // console.log(user.id)

  const booking = await pool.query(`SELECT *FROM bookings WHERE customer_id = $1 `,[user.id]);
  // console.log(booking)
  

  const enriched = [];
  for(const b of booking.rows){

    const endDate = new Date(b.rent_end_date);
    if(b.status === "active" && today > endDate){

      await pool.query(`UPDATE bookings SET status = 'return' WHERE id = $1`,[b.id]);
      await pool.query(`UPDATE vehicles SET availability_status = 'available' WHERE id = $1`,[b.vehicle_id]);

      b.status = 'return';
    }

     const vehicle = await pool.query(
          `SELECT vehicle_name, registration_number, type FROM vehicles WHERE id=$1`,
          [b.vehicle_id]
      );

      enriched.push({
        ...b,
        vehicle:vehicle.rows[0]
      });
  }
  return enriched;
  
}



const UpdateBookings = async(user:any,id:string)=>{
   const today = new Date();
   

  if(user.role === "customer"){
    const result = await pool.query(`SELECT *FROM bookings WHERE id = $1`,[id]);

    

    if(result.rowCount === 0){
      throw new Error("booking not found!")
    };

    const booking = result.rows[0];

    if(booking.customer_id !== user.id){
      throw new Error("UNAUTHORIZED");
    };

    const startDate = new Date(booking.rent_start_date);

    if(startDate <= today){
      throw new Error("Can not cancel after start")
    }

    const cancelBooking = await pool.query(`UPDATE bookings SET status = $1 WHERE id = $2 RETURNING*`,["cancelled",id]);

    
    return cancelBooking.rows[0];

  }

  if(user.role === "admin"){
    const booking = await pool.query(`UPDATE bookings SET status = $1 WHERE id = $2 RETURNING*`,["return",id]);
    // console.log(booking);

    if(booking.rowCount === 0){
      throw new Error("Booking not found!");
    };

    const vehicleId = booking.rows[0].vehicle_id;

    const updateVehicleStatus = await pool.query(`UPDATE vehicles SET availability_status = $1 WHERE id = $2 RETURNING*`,["available",vehicleId]);

    if(updateVehicleStatus.rowCount === 0){
      throw new Error("Vehicles not found!");
    }

    return{
      ...booking.rows[0],
      vehicle:{
        availability_status: updateVehicleStatus.rows[0].availability_status,
      }
    }
  }
  




}



export const bookingService = {
  createBooking,
  getBookingInfo,
  UpdateBookings,
  
}
