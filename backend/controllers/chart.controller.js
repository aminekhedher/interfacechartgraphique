const Chart = require('../models/chart.model');

exports.getData = async (req, res) => {
  try {
    const data = await Chart.getAll();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addData = async (req, res) => {
  try {
    const result = await Chart.create(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};