import { loginEntry } from "../controllers/login.controller.js";
import e from "express";
const loginRouter = e.Router();
loginRouter.post('/login',loginEntry);

export default loginRouter;




