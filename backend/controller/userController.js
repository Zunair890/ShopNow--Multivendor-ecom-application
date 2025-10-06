import path from "path";
import User from "../model/userModel.js";
import ErrorHandler from "../utils/ErrorHandler.js";
import fs from "fs"
export const createUser = async (req, res, next) => {
    try {
        const { name, email, password } = req.body;
        
        console.log("Received user data:", { name, email, password });
        console.log("Received file:", req.file);
        
        const userEmail = await User.findOne({ email });

        if (userEmail) {
            
            const filename= req.file.filename;
            const filePath= `uploads/${filename}`;
            fs.unlink(filePath,(err)=>{
                if(err){
                    console.log(err);
                    res.status(500).json({message:"Error deleting the file!"})
                }
                else{
                    res.json({
                        message: "File deleted successfully!"
                    })
                }
            });
            return next(new ErrorHandler("User already exists"),400)
        }

        // Handle avatar - the model expects avatar.public_id and avatar.url
        let avatarData = {
            public_id: "default_avatar",
            url: "https://via.placeholder.com/150" // Default avatar
        };

        if (req.file) {
            const filename = req.file.filename;
            avatarData = {
                public_id: filename, // Use filename as public_id for now
                url: `http://localhost:8000/${filename}` // Full URL to access the uploaded file
            };
        }

        const userData = {
            fullName: name, // Model expects 'fullName', not 'name'
            email: email,
            password: password,
            avatar: avatarData
        };

        console.log("User object created:", userData);

        // Create user in database
        const newUser = await User.create(userData);
        
        res.status(201).json({
            success: true,
            message: "User created successfully!",
            newUser
        });

    } catch (error) {
        console.log("Error in createUser:", error);
        return next(new ErrorHandler(error.message, 500));
    }
};

