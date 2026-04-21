import express from "express";
import adminAuth from "../middlewares/adminAuth.js";
import { getSiteInfo, updateSiteInfo } from "../controllers/siteController.js";

const siteRouter = express.Router();

siteRouter.get("/", getSiteInfo);
siteRouter.post("/", adminAuth, updateSiteInfo);

export default siteRouter;
