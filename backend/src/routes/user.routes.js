import express from "express";
import {
  getUsers,
  getUserwithisId,
  logout,
  refreshToken,
  signIn,
  SignUp,
} from "../controllers/user.controller.js";
const router = express.Router()

router.post("/signup", SignUp);
router.post("/signin", signIn);
router.get("/logout", logout);
router.get("/getusers", getUsers);
router.get("/getsingleuser/:id", getUserwithisId);
router.get("/refresh-token", refreshToken);

export default router
