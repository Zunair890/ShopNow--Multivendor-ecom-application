
import dotenv from 'dotenv';
import app from "./app.js";
import connectDB from "./db/Database.js";

// Load environment variables first
if(process.env.NODE_ENV !== "PRODUCTION"){
    dotenv.config({
        path: "./config/.env"
    });
}

// Now we can safely use environment variables
const PORT = process.env.PORT || 4000;

console.log(`Environment loaded - PORT: ${PORT}`);
console.log(`DB_URL loaded: ${process.env.DB_URL ? 'Yes' : 'No'}`);

// handling uncaught exceptions
process.on("uncaughtException",(err)=>{
    console.log(`Error: ${err.message}`);
    console.log("Shutting down server for handling uncaught exception")
})



// connect DATABASE first
connectDB();

// listning to the server
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});
// unhandled promise rejection

