const express = require('express');
const router = express.Router();
const chartController = require('../controllers/chart.controller');

router.get('/data', chartController.getData);
router.post('/data', chartController.addData);

module.exports = router;