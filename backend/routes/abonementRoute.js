import express from "express";
import authAdmin from "../middleware/authAdmin.js";
import { addAbonement, deleteAbonement, listAbonement, updateAbonementPrice } from "../controllers/abonementController.js";

const abonementRouter = express.Router();

abonementRouter.post("/add", authAdmin, addAbonement);
abonementRouter.delete("/delete/:id", authAdmin, deleteAbonement);
abonementRouter.get("/list", listAbonement);
abonementRouter.put("/update-price/:id", authAdmin, updateAbonementPrice)

export default abonementRouter;