import express from "express";
import { analyzeDependencies, getDependencies, getHealthStatus } from "../controllers/dependencyCntrl.js";

const router = express.Router();

router.post("/analyze", analyzeDependencies);
router.post("/scan", analyzeDependencies);
router.get("/", getDependencies);
router.get("/status", getHealthStatus);

export default router;
