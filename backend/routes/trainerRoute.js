import express from "express";
import authAdmin from "../middleware/authAdmin.js";
import upload from "../configs/multer.js";
import { addTrainer, deleteTrainer, listTrainer } from "../controllers/trainerController.js";

const trainerRouter = express.Router();

trainerRouter.post("/add", authAdmin, upload.single("image"), addTrainer);
trainerRouter.delete("/delete/:id", authAdmin, deleteTrainer);
trainerRouter.get("/list", listTrainer);

export default trainerRouter;