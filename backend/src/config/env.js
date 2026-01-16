import dotenv from "dotenv";
import path from "path";

// load .env from backend root
dotenv.config({
  path: path.resolve(process.cwd(), ".env"),
});