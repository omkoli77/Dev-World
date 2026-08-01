import validator from "validator";
import User from "../models/user.model.js"

// Regitser user (signup)
const signup = async (req, res)=>{
    const {name, email, phoneNumber, password, gender, age} = req.body?.user;
    const genderArray = ["male", "female", "transgender"];

    if(!name || !email || !phoneNumber || !password || !gender || !age) throw new Error("missing field");
    if (!validator.isEmail(email)) throw new Error("Email address is incorrect");
    if(!validator.isMobilePhone(phoneNumber)) throw new Error("Phone number is wrong");
    if(!validator.isStrongPassword(password)) throw new Error("Password is weeak");
    if(!genderArray.includes((gender.trim().toLowerCase()))) throw new Error("Gender not valid");
    if(age<18 || age>100) throw new Error("Age is invalid");


    let existingUser = await User.findOne({$or: [{email}, {phoneNumber}]});
    if(existingUser) throw new Error("User all reday registered");

    let user = new User(req.body.user);
    await user.save();

    console.log(user)
    
    console.log("signup controller run");
    res.send("user registered successfully");
};

export {signup};