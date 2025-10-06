import express from "express";
const app= express()

// config

if(process.env.NODE_ENV !== "PRODUCTION")
    {
      import("dotenv").then((dotenv)=>{
        dotenv.config();
      })
    }

    export default app;