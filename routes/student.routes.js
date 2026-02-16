import express from 'express';
import {getAllStudentsList,createNewStudent,deleteSingleStudent} from '../controllers/student.controller.js'

const studentRouter = express.Router();
const check = (req, res, next) => {
    console.log(req)
    console.log(res)
  console.log("Middleware running");
  next();
};

studentRouter.get('/allStudents',check,getAllStudentsList);
studentRouter.post('/createStudent',createNewStudent);
studentRouter.delete('/deleteStudent/:id',deleteSingleStudent);



export default studentRouter