import { Schema,model } from "mongoose";

const loginSchema = new Schema({
    email:String,
    password:String
})

const loginModel = model('login',loginSchema);

export default loginModel