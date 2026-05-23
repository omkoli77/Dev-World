import mongoose, { Mongoose } from "mongoose";

const userSchema = new mongoose.Schema({
   name:{
    type: String,
    required: true,
    minLength: 2,
    maxLength: 26
   },

   email: {
    type: String,
    required: true,
    minLength: 4,
    maxLength: 36,
    unique: true
   },
   
   phoneNumber: {
    type: Number,
    required: true,
    unique: true
   },

   password: {
    type: String,
    required: true,
    minLength: 7,
    maxLength: 21
   },

   gender: {
    type: String,
    enum: ["male", "female", "transzender"],
    required: true
   }
});

export default mongoose.model("User", userSchema);

