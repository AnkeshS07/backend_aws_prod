import Router from "express";
import {
  createUser,
  loginUser,
  getAllUsers,
} from "../controller/userController";
import auth from "../middleware/auth";

const router = Router();

router.post("/user", createUser);
router.post("/auth/user/login", loginUser);
router.get("/users", getAllUsers);
export default router;
