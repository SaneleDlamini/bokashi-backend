import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import userRoutes from './routes/userRoute.js';
import wasteRoutes from './routes/wasteCollectionRoute.js';
import customerRoute from './routes/customerRoute.js';
import customerGroupRoute from './routes/customerGroupRoute.js';
import siteInfoRoute from './routes/siteInfoRoute.js';
import brandRoute from './routes/brandRoute.js';
import regionRoute from './routes/regionRoute.js';
import serviceAreaRoute from './routes/serviceAreaRoute.js';
import wasteEntry from './routes/wasteEntryRoute.js';



dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Parse JSON bodies

// Test route
app.get("/", (req, res) => {
  res.send("MERN Backend is running...");
});

// MongoDB connection
mongoose.connect(process.env.DATABASE_CONNECTION, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

app.use('/api/users', userRoutes);
app.use('/api/waste-collection', wasteRoutes);
app.use('/api/customer', customerRoute);
app.use('/api/customer-group', customerGroupRoute);
app.use('/api/site-info', siteInfoRoute);
app.use('/api/brand', brandRoute);
app.use('/api/region', regionRoute);
app.use('/api/service-area', serviceAreaRoute);
app.use('/api/waste-entry', wasteEntry)




const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


