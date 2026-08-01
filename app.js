import express from "express";
import connectDb from "./src/database.js";
import User from "./src/models/user.model.js";
import validator from "validator";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import authRouter from "./src/routes/auth.route.js"
import dotenv from "dotenv"
dotenv.config();
const app = express();

app.use(cookieParser());
app.use(express.urlencoded({extended: true}));
app.use(express.json());

app.use("/api/v1/auth", authRouter);

// Register New User
app.post("/api/v1/signup", async (req, res)=>{
    let {name, email, phoneNumber, password, gender} = req.body?.user;
    let existingUser = await User.findOne({$or: [{email}, {phoneNumber}]});
    const user = new User(req.body?.user);
    if(!existingUser){
        if(!validator.isEmail(email)){
            return res.status(400).send("Invalid email please give correct");
        }
        else if(!validator.isMobilePhone(phoneNumber)){
            return res.status(400).send("Invalid phonenumber please give correct");
        }
        else if(!validator.isStrongPassword(password)){
            return res.status(400).send("Please enter strong password");
        }
        
        const registeredUser = await user.save();
        res.send("User registered successfully");
    }
    else{
        res.status(400).send("User all ready registered");
    }
    
    console.log("signup request recived", existingUser);
});

// Login User
app.post("/api/v1/login", async(req, res)=>{
    let {email, phoneNumber, password} = req.body?.user || {};
    let user = await User.findOne({$or: [{email}, {phoneNumber}]});
    const isPassword = await user.validatePassword(password);
    console.log(isPassword);
    if(!email && !phoneNumber){
        throw new error("Email or Phone Number is required");
    }

    let accessToken = await user.createAccessToken();
    console.log(accessToken);
    res.cookie("accessToken", accessToken).send("User Loggin Successfully");
});

// Get All Users  
app.get("/api/v1/users", async(req, res)=>{
    console.log("get all users request recived");
    const allUsers = await User.find();
    console.log(allUsers);
    res.send("All Users successfully");
});

// Get Specific User Using Id
app.get("/api/v1/user/:id", async(req, res)=>{
    let id = req.params?.id;
    const user = await User.findById(id);
    console.log("get user request recived id is :- ", user);
    let accessToken = req.cookies?.accessToken;
    let decodedToken = await jwt.verify(accessToken, "jwtpassword");
    console.log(decodedToken)
    if(user){
        res.send("User saved in database");
    }
    else{
        res.status(404).send("User not found")
    }
});

// Update User
app.put("/api/v1/user/:id", async(req, res)=>{
    const {name} = req.body;
    let {id} = req.params;
    const allowedUpdated = ["name", "password", "gender", "profilePhoto", "age", "location"];
    const ans = Object.keys(req.body).every((el)=> allowedUpdated.includes(el));
    if(!ans){
       return res.status(400).send("user not able to update");
    }

    const user = await User.findByIdAndUpdate(id, {...req.body},{new: true, runValidators: true});
    console.log("Edite User Request Recived ",user);
    res.send("User Updated Successfully");
});

// Delete User
app.delete("/api/v1/user/:id", async(req, res)=>{
    const id = req.params?.id;
    const deletedUser = await User.findByIdAndDelete(id);
    console.log("delete user request recived now id :- ",deletedUser);
    res.send("User Deleted Successfully");
});

// Connect Database First Then Server On
connectDb()
.then(()=>{   
    console.log("Database connection was successfully");
    app.listen(8080, ()=>{
        console.log("server is on port 8080")
    });
})
.catch((error)=>{
    console.log("Database Connection Not Connected");
    console.log(error)
});