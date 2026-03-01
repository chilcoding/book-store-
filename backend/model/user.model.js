import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

    fullname:{type:String,required:true,maxlength:50},
    email:{type:String,required:true,maxlength:50},
    password:{type:String,required:true,minlength:8},

})

export const User = mongoose.model("User",userSchema)