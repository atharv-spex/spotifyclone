import { Router } from "express";
import { getAdmin } from "../controller/admin.contoller.js";

const router = Router();

router.get("/", getAdmin);

export default router;