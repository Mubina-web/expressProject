import express from 'express';
import { config } from 'dotenv';
config();

import { connectDB } from './config/db.js';
import router from './routers/product.route.js';

const app = express();
const PORT = +process.env.PORT || 3000;
app.use(express.json());

await connectDB();
app.use('/product', router);


app.listen(PORT, () => console.log('Sever is running on port', PORT));