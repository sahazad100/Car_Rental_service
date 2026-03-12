import config from ".";
import { Pool } from "pg";

export const pool = new Pool({
  connectionString:`${config.connection_sring}`
})

export const initDB = async()=>{
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(250) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL CHECK (length(password) >= 6),
    phone VARCHAR(20) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('admin', 'customer')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    `);

  await pool.query(`
      CREATE TABLE IF NOT EXISTS vehicles(
      id SERIAL PRIMARY KEY,
      vehicle_name VARCHAR(100),
      type VARCHAR(100) NOT NULL CHECK (type IN ('car','bike','van','SUV')),
      registration_number VARCHAR(50) NOT NULL UNIQUE,
      daily_rent_price NUMERIC(10,2) NOT NULL CHECK (daily_rent_price > 0),
      availability_status VARCHAR(100) CHECK (availability_status IN ('available','booked')),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
      `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS bookings(
    id SERIAL PRIMARY KEY,
    customer_id INT REFERENCES users(id) ON DELETE CASCADE,
    vehicle_id INT REFERENCES vehicles(id) ON DELETE CASCADE,
    rent_start_date TIMESTAMP DEFAULT NOW(),
    rent_end_date TIMESTAMP DEFAULT NOW(),
    total_price NUMERIC(10,2) NOT NULL CHECK(total_price > 0),
    status VARCHAR(100) CHECK(status IN ('active','cancelled','return'))
    )
    `)
}