import abonementModel from "../models/abonementModel.js";

export const addAbonement = async (req, res) => {
    try {
        const { name, price, period, freeze, composition } = req.body;

        if (!name || !price || !period || !freeze || !composition) {
            return res.json({ success: false, message: "Fill in all fields" });
        }

        const newAbonement = await abonementModel.create({ name, period, price, freeze, composition });

        res.json({ success: true, message: "Membership added", abonement: newAbonement });

    } catch (error) {
        console.error(error);
        res.json({ success: false, message: error.message });
    }
};

export const deleteAbonement = async (req, res) => {
    try {
        const { id } = req.params;
        const abonement = await abonementModel.findById(id);
        if (!abonement) return res.json({ success: false, message: "Membership not found" });

        await abonementModel.findByIdAndDelete(id);
        res.json({ success: true, message: "Membership deleted" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

export const listAbonement = async (req, res) => {
    try {
        const abonements = await abonementModel.find().sort({ createdAt: -1 });
        res.json({ success: true, abonements });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
};

export const updateAbonementPrice = async (req, res) => {
    try {
        const { id } = req.params
        const { price } = req.body

        if (!price) {
            return res.json({ success: false, message: "Specify price" })
        }

        const abonement = await abonementModel.findByIdAndUpdate(
            id,
            { price },
            { new: true }
        )

        if (!abonement) {
            return res.json({ success: false, message: "Membership not found" })
        }

        res.json({ success: true, message: "Price updated", abonement })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}