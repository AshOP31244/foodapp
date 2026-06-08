import express from "express";
import {
  createFoodItem,
  getAllFoodItems,
  getFoodItemById,
  updateFoodItem,
  deleteFoodItem,
  deleteAllFoodItems,
} from "../controllers/foodItem.controller.js";

const router = express.Router();

router.post("/", createFoodItem);
router.get("/", getAllFoodItems);
router.get("/:id", getFoodItemById);
router.put("/:id", updateFoodItem);
router.delete("/:id", deleteFoodItem);
router.delete("/", deleteAllFoodItems);

export default router;
