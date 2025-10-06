import express from "express";
import ErrorHandler from "./utils/ErrorHandler.js";
import cookieParser from "cookie-parser";
const app= express();
import bodyParser from "body-parser";
import fileUpload from "express-fileupload"
app.use(express.json());
app.use(cookieParser());
app.use(bodyParser.urlencoded({extended:true}));
app.use(fileUpload({useTempFiles: true}))



// config
if(process.env.NODE_ENV !== "PRODUCTION")
    {
      import("dotenv").then((dotenv)=>{
        dotenv.config();
      })
    }


// for errorHandling

app.use(ErrorHandler);
    export default app;