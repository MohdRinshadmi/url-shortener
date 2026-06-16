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

// app.use(PORT, () => {
//     console.log(`Server is running on port ${PORT}`);
// });

// --- Note: What each part does ---
// 1. Import required modules: express (web framework), cors (CORS support), dotenv (environment variables),
//    connectDB (MongoDB connection), Router (API routes), swaggerUi & swaggerDocs (API documentation).
// 2. Load environment variables from .env file using dotenv.
// 3. Create an Express app instance.
// 4. Enable CORS for all routes to allow cross-origin requests.
// 5. Set the server port from environment or default to 3000.
// 6. Connect to MongoDB using connectDB().
// 7. Add middleware to parse JSON and URL-encoded request bodies.
// 8. Serve Swagger API documentation at /api/docs.
// 9. Register main API routes from Router.
// 10. Start the server and listen on the specified port.
// 11. (Redundant) app.use(PORT, ...) is not needed and can be removed.
