import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    description: { type: String, required: true },
    sertificate: { type: String, required: true },
    composition: { type: String, required: true },
    form: { type: String, required: true },
    aim: { type: String, default: '' },
    taste: { type: String, default: '' },
    country: { type: String, required: true },
    image: { type: String, required: true },
}, { timestamps: true });

const productModel = mongoose.models.product || mongoose.model('product', productSchema);

export default productModel;