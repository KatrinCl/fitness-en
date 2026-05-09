import mongoose from 'mongoose';

const trainerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    field: { type: String, required: true },
    image: { type: String, required: true },
}, { timestamps: true });

const trainerModel = mongoose.models.trainer || mongoose.model('trainer', trainerSchema);

export default trainerModel;