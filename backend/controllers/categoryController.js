import categoryModel from "../models/categoryModel.js"

export const addCategory = async (req, res) => {
    try {
        const { name } = req.body

        if (!name) {
            return res.json({ success: false, message: "Enter name" })
        }

        const existing = await categoryModel.findOne({ name })

        if (existing) {
            return res.json({ success: false, message: "Category already exists" })
        }

        const category = new categoryModel({ name })

        await category.save()

        res.json({ success: true, message: 'Category added', category })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

export const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params

        await categoryModel.findByIdAndDelete(id)

        res.json({ success: true, message: 'Category deleted' })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

export const listCategory = async (req, res) => {
    try {
        const categories = await categoryModel.find()

        res.json({ success: true, categories })

    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}