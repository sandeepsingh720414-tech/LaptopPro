const express = require("express");
const router = express.Router();

const Component = require("../models/Component");

// GET all components
router.get("/", async (req, res) => {
  try {
    const components = await Component.find();

    res.status(200).json(components);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch components",
      error: error.message,
    });
  }
});

// POST component
router.post("/", async (req, res) => {
  try {
    const { category, name, price } = req.body;

    if (!category || !name || !price) {
      return res.status(400).json({
        message: "Please provide category, name and price",
      });
    }

    const component = await Component.create({
      category,
      name,
      price,
    });

    res.status(201).json(component);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create component",
      error: error.message,
    });
  }
});

module.exports = router;