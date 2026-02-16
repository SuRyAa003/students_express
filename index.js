import express from 'express';
import studentRouter from './routes/student.routes.js'
import loginRouter from './routes/login.routes.js'
import dbConnection from './lib/dbInfo.js';
import cors from 'cors';
import dotenv from "dotenv";
dotenv.config();

const app = express();
const port = 1561;
// console.log(app);

app.use(cors());
app.use(express.json());


const check = (req, res, next) => {
  console.log("Middleware running");
  next();
};

app.use(check)


dbConnection();

app.use('/api',studentRouter)
app.use('/api',loginRouter)


app.listen(port,(()=> console.log(`my port is running on ${port}`)));





