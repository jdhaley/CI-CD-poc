import express, { Application } from 'express';
import mongoose from 'mongoose';
import * as dotenv from 'dotenv';
import PersonRoutes from './routes/PersonRoutes';

// Load environment variables from .env file (for local development)
dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 8080;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ts_poc';

app.use(express.json());
app.use('/api/people', PersonRoutes);

// MongoDB connection
mongoose.connect(MONGO_URI)
	.then(() => {
		console.log('MongoDB connected successfully.');
		app.listen(PORT, () => {
			console.log(`Server is running on port ${PORT}`);
		});
	})
	.catch((err) => {
		console.error('MongoDB connection error:', err);
		process.exit(1);
	});