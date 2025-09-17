import express from "express";
import cors from "cors";
import connectDB from "./src/config/db.js";
import dotenv from "dotenv";
import Router from "./src/routes/route.js";
import swaggerUi from "swagger-ui-express";
import { swaggerDocs } from "./swagger.config.js";

dotenv.config();

const app = express();

app.use(cors({
  origin: '*'
})); // Enable CORS for all routes
const PORT = process.env.PORT || 3000;

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Middleware to parse URL-encoded bodies

app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));
app.use("/", Router);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.use(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
