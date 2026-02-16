import studentModel from '../models/student.model.js'

export const getAllStudentsList = async(req,res)=>{
    try {
        const allList = await studentModel.find();
        return res.status(200).json({status:'success',data : allList}); 
    } catch (error) {
        return res.status(500).json({status:'failure',error : error}); 
    }
}


export const createNewStudent = async (req,res)=>{
    console.log(req.body);
    const newStu = new studentModel(req.body);
    try {
        const newStudent = await newStu.save();
        return res.status(200).json({status:'success',data : newStudent}); 
    } catch (error) {
        return res.status(500).json({status:'failure',error : error.message}); 
    }
}

export const deleteSingleStudent = async(req,res)=>{
    console.log(req.params);
    console.log(req.body);
    try {
            const removeStud = await studentModel.findOneAndDelete(req.params.id)
            return res.status(200).json({status:'success',data : removeStud})
    } catch (error) {
        return res.status(500).json({status:'failure',error : error.message}); 
    }
}