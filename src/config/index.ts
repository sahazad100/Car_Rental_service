import dotenv from "dotenv";
import path from "path";
 
dotenv.config({path:path.join(process.cwd(),".env")});

const config = {
  connection_sring: process.env.CONNECTION_SRTING as string,
  port: process.env.port,
  JWT_secret: process.env.JWT_SECRET as string,
}

export default config;