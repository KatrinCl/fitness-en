import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import cookieParser from "cookie-parser";
import connectDB from './configs/db.js';
import categoryRouter from './routes/categoryRoute.js';
import adminRoute from './routes/adminRoute.js';
import productRouter from './routes/productRoute.js';
import trainerRouter from './routes/trainerRoute.js';
import abonementRouter from './routes/abonementRoute.js';

const app = express()
const port = process.env.PORT || 4000;

connectDB()

app.use(express.json({limit: '5mb'}))
app.use(cookieParser());

const allowedOrigins = ['http://localhost:5173', 'http://localhost:5174', 'https://fitness-en.vercel.app', 'https://fitness-en-server.vercel.app']

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}));

app.use('/api/admin', adminRoute)
app.use('/api/category', categoryRouter)
app.use('/api/product', productRouter)
app.use('/api/team', trainerRouter)
app.use('/api/abonement', abonementRouter)

app.get('/', (req, res) => res.send('API Working'))

app.listen(port, () => console.log('Server started on PORT: ' + port))
