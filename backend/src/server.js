import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import foodItemRoutes from "./routes/foodItem.routes.js";
import { initDB } from "./db.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

initDB();

app.use("/api/fooditem", foodItemRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "FoodApp API is running",
    version: "1.0.0",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
