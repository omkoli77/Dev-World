import mongoose, { Mongoose } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const UserSchema = new mongoose.Schema({
   name:{
    type: String,
    required: true,
    minLength: 2,
    maxLength: 50
   },

   email: {
    type: String,
    required: true,
    minLength: 4,
    maxLength: 100,
    unique: true
   },
   
   phoneNumber: {
    type: Number,
    required: true,
    unique: true,
   },

   password: {
    type: String,
    required: true,
    minLength: 7,
    maxLength: 50
   },

   gender: {
    type: String,
    enum: ["male", "female", "transgender"],
    required: true
   },

   age: {
      type: Number,
      min: 16,
      max: 100,
      required: true
   },

   profilePhoto: {
      type: String,
      trim: true,
      set: (v)=> v===""? "https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTAxL3JtNjA5LXNvbGlkaWNvbi13LTAwMi1wLnBuZw.png": v,
      default: "https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTAxL3JtNjA5LXNvbGlkaWNvbi13LTAwMi1wLnBuZw.png"
   },

   location: {
      type: String,
      minLength: 3,
      maxLength: 100
   }

}, {timestamps: true});

UserSchema.pre("save", async function(){
   if(!this.isModified(this.password)){
      this.password = await bcrypt.hash(this.password, 10);
      console.log(!this.isModified(this.password));
      console.log("Database middlewear run");
   }
});

UserSchema.methods.validatePassword = async function(p){
   return await bcrypt.compare(p, this.password);
};

UserSchema.methods.createAccessToken = async function(){
   let accessToken = await jwt.sign({_id: this._is}, process.env.JWT_SECREATE, {expiresIn: "1h"});
   return accessToken;
}

export default mongoose.model("User", UserSchema);

