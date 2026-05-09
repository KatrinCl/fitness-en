import productModel from "../models/productModel.js";
import cloudinary from "../configs/cloudinary.js";

export const addProduct = async (req, res) => {
  try {
    const { name, category, price, quantity, description, sertificate, composition, form, aim, taste, country } = req.body;

    if (!name || !category || !price || !quantity || !description || !sertificate || !composition || !form || !country) {
      return res.json({ success: false, message: "Fill in all fields" });
    }

    if (!req.file) {
      return res.json({ success: false, message: "Add an image" });
    }

    const base64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

    const result = await cloudinary.uploader.upload(base64, {
      folder: "products",
      transformation: [
        { width: 1280, crop: "scale" },
        { fetch_format: "auto" },
        { quality: "auto" }
      ]
    });

    const image = result.secure_url;

    const product = await productModel.create({
      name,
      category,
      price,
      quantity,
      description,
      sertificate,
      composition,
      form,
      aim: aim || "",
      taste: taste || "",
      country,
      image
    });

    res.json({ success: true, message: "Product added", product });

  } catch (error) {
    console.error("UPLOAD ERROR:", error);
    res.json({ success: false, message: error.message });
  }
};

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await productModel.findById(id);
        if (!product) return res.json({ success: false, message: "Product not found" });

        await productModel.findByIdAndDelete(id);
        res.json({ success: true, message: "Product deleted" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

export const listProduct = async (req, res) => {
    try {
        const products = await productModel.find().sort({ createdAt: -1 });
        res.json({ success: true, products });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

export const updateProductPrice = async (req, res) => {
    try {
        const { id } = req.params
        const { price } = req.body

        if (!price) {
            return res.json({ success: false, message: "Specify price" })
        }

        const product = await productModel.findByIdAndUpdate(
            id,
            { price },
            { new: true }
        )

        if (!product) {
            return res.json({ success: false, message: "Product not found" })
        }

        res.json({ success: true, message: "Price updated", product })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}