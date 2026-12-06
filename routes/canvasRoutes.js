const express = require('express');
const router = express.Router();
const canvasController = require('../controllers/canvasController');
const db = require('../database/db');
const baseRoute = 'canvas';

router.get(`/${baseRoute}`, (req, res) => {
    canvasController.getEmptyBoard(req, res)
});

router.get(`/${baseRoute}/:canvasId`, async (req, res) => {
    await canvasController.getCanvasById(req, res);
});

router.post(`/${baseRoute}`, async (req, res) => {
    await canvasController.createCanvas(req, res);
});

router.put(`/${baseRoute}/:canvasId`, async (req, res) => {
    await canvasController.updateCanvas(req, res);
});

module.exports = router;
