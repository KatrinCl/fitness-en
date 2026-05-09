import express from "express";
import authAdmin from "../middleware/authAdmin.js";
import { addProduct, deleteProduct, listProduct, updateProductPrice } from "../controllers/productController.js";
import upload from "../configs/multer.js";

const productRouter = express.Router();

productRouter.post("/add", authAdmin, upload.single("image"), addProduct);
productRouter.delete("/delete/:id", authAdmin, deleteProduct);
productRouter.get("/list", listProduct);
productRouter.put("/update-price/:id", authAdmin, updateProductPrice);

export default productRouter;