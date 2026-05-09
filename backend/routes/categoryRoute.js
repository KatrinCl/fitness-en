import express from 'express'
import { addCategory, deleteCategory, listCategory } from '../controllers/categoryController.js'
import authAdmin from '../middleware/authAdmin.js'

const categoryRouter = express.Router()

categoryRouter.post('/add', authAdmin, addCategory)
categoryRouter.delete('/delete/:id', authAdmin, deleteCategory)
categoryRouter.get('/list', listCategory)

export default categoryRouter;