const express = require('express');
const router = express.Router();
const canvasController = require('../controllers/canvasController');
const db = require('../database/db');
const baseRoute = 'canvas';

router.get(`/${baseRoute}`, (req, res) => {
    canvasController.getEmptyBoard(req, res)
});

router.get(`/${baseRoute}/test`, async (req, res) => {
    await canvasController.getCanvasById(req, res)
});

module.exports = router;
