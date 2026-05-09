import cloudinary from "../configs/cloudinary.js";
import trainerModel from "../models/trainerModel.js";

export const addTrainer = async (req, res) => {
    try {
        const { name, field } = req.body;

        if (!name || !field) {
            return res.json({ success: false, message: "Fill in all fields" });
        }

        if (!req.file) {
            return res.json({ success: false, message: "Add an image" });
        }

        const base64 = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

        const result = await cloudinary.uploader.upload(base64, {
            folder: "trainers",
            transformation: [
                { width: 1280, crop: "scale" },
                { fetch_format: "auto" },
                { quality: "auto" }
            ]
        });

        const image = result.secure_url;

        const newTrainer = await trainerModel.create({ name, field, image });

        res.json({ success: true, message: "Trainer added", trainer: newTrainer });

    } catch (error) {
        console.error("UPLOAD ERROR:", error);
        res.json({ success: false, message: error.message });
    }
};

export const deleteTrainer = async (req, res) => {
    try {
        const { id } = req.params;
        const trainer = await trainerModel.findById(id);
        if (!trainer) return res.json({ success: false, message: "Trainer not found" });

        await trainerModel.findByIdAndDelete(id);
        res.json({ success: true, message: "Trainer deleted" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

export const listTrainer = async (req, res) => {
    try {
        const trainers = await trainerModel.find().sort({ createdAt: -1 });
        res.json({ success: true, trainers });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};