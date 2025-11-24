import { Router } from "express";
import {
    getAllUsers,
  getUser,
  getUsersByAge,
  postUser,
  updateUser,
  upsertUser,
} from "../controllers";

const router = Router();

router.get("/", getAllUsers);

router.post("/", postUser);

router.put("/", updateUser);

router.get("/age", getUsersByAge);

router.post("/upsert", upsertUser);

export default router;
