const Component = require("../models/Component");

// Add Component
exports.addComponent = async (req, res) => {
  try {
    const component = await Component.create(req.body);

    res.status(201).json(component);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get All Components
exports.getComponents = async (req, res) => {
  try {
    const components = await Component.find();

    res.json(components);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update Component
exports.updateComponent = async (req, res) => {
  try {
    const component = await Component.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(component);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete Component
exports.deleteComponent = async (req, res) => {
  try {
    await Component.findByIdAndDelete(req.params.id);

    res.json({ message: "Component Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};