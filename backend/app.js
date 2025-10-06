import express from "express";
import errorHandler from "./middleware/error.js";
import cookieParser from "cookie-parser";
import userRoutes from "./routes/userRoutes.js";
const app= express();
import bodyParser from "body-parser";
import cors from "cors";



// using middleware
app.use(express.json());
app.use(cors());
app.use(cookieParser());
app.use("/",express.static("uploads"))
app.use(bodyParser.urlencoded({extended:true}));

// Routes
app.use("/api/v2/user", userRoutes);

// config
if(process.env.NODE_ENV !== "PRODUCTION")
    {
      import("dotenv").then((dotenv)=>{
        dotenv.config();
      })
    }




// for errorHandling
app.use(errorHandler);
    export default app;