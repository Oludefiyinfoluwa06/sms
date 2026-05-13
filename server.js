import { connectDB } from './config/connectDb.js';
import { config } from 'dotenv';
import express from 'express';
import studentRoute from './routes/studentRoute.js';
import authRoute from './routes/authRoute.js';

config();

const app = express();
app.use(express.json());

connectDB();

app.listen(process.env.PORT, () => {
	console.log(`Server listening on PORT: ${process.env.PORT}`);
});

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use('/api/student', studentRoute);
app.use('/api/auth', authRoute);
