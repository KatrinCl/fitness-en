import mongoose from 'mongoose';

const abonementSchema = new mongoose.Schema({
    name: { type: String, required: true },
    period: { type: String, required: true },
    freeze: { type: String, required: true },
    composition: { type: String, required: true },
    price: { type: Number, required: true }
}, { timestamps: true });

const abonementModel = mongoose.models.abonement || mongoose.model('abonement', abonementSchema);

export default abonementModel;