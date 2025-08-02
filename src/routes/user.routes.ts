
import {Router} from "express";
import { getUsers, registerUser } from "../controllers/user.controller";
import { isAdmin } from "../middlewares/auth";


const router = Router();
router.post('/register',registerUser);
router.get('/', getUsers);
router.get('/', isAdmin);


export default router;