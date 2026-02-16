import { model,Schema } from "mongoose";

export const generateStudentID = () => {
  const studentID = Math.floor(100000 + Math.random() * 900000);
  return studentID;
}

const studentSchema = new Schema({
    name:{type:String,require:true},
    address:{type:String,require:true},
    age:{type:Number,require:true},
    phNo:{type:Number,require:true},
    pinCode:{type:Number,require:true},
    id:{type:String,default:generateStudentID(),unique:true}
})

const studentModel = model('studentSchema',studentSchema)


export default studentModel