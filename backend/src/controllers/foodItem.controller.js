import db from "../db.js";

// CREATE
export const createFoodItem = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      calories,
      image_url,
      available,
    } = req.body;

    if (!name || price === undefined) {
      return res.status(400).json({
        error: "name and price are required",
      });
    }

    const result = await db.query(
      `INSERT INTO fooditems
      (name, description, price, category, calories, image_url, available)
      VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING *`,
      [
        name,
        description || null,
        price,
        category || null,
        calories || null,
        image_url || null,
        available ?? true,
      ],
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({
      error: err.message,
    });
  }
};

// GET ALL
export const getAllFoodItems = async (req, res) => {
  try {
    const keyword = req.query.Name;

    let result;

    if (keyword) {
      result = await db.query(
        `SELECT * FROM fooditems
         WHERE name ILIKE $1
         ORDER BY created_at DESC`,
        [`%${keyword}%`],
      );
    } else {
      result = await db.query(
        `SELECT * FROM fooditems
         ORDER BY created_at DESC`,
      );
    }

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// GET BY ID
export const getFoodItemById = async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM fooditems WHERE id = $1", [
      req.params.id,
    ]);

    if (!result.rows.length) {
      return res.status(404).json({
        error: "Food item not found",
      });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// UPDATE
export const updateFoodItem = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      calories,
      image_url,
      available,
    } = req.body;

    const existing = await db.query("SELECT * FROM fooditems WHERE id = $1", [
      req.params.id,
    ]);

    if (!existing.rows.length) {
      return res.status(404).json({
        error: "Food item not found",
      });
    }

    const current = existing.rows[0];

    const updated = await db.query(
      `UPDATE fooditems
      SET
      name=$1,
      description=$2,
      price=$3,
      category=$4,
      calories=$5,
      image_url=$6,
      available=$7
      WHERE id=$8
      RETURNING *`,
      [
        name ?? current.name,
        description ?? current.description,
        price ?? current.price,
        category ?? current.category,
        calories ?? current.calories,
        image_url ?? current.image_url,
        available ?? current.available,
        req.params.id,
      ],
    );

    res.json(updated.rows[0]);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// DELETE ONE
export const deleteFoodItem = async (req, res) => {
  try {
    const result = await db.query(
      "DELETE FROM fooditems WHERE id = $1 RETURNING *",
      [req.params.id],
    );

    if (!result.rows.length) {
      return res.status(404).json({
        error: "Food item not found",
      });
    }

    res.json({
      message: "Food item deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

// DELETE ALL
export const deleteAllFoodItems = async (req, res) => {
  try {
    await db.query("DELETE FROM fooditems");

    res.json({
      message: "All food items deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};
