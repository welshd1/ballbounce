import { getService } from '../services/canvasService.js';
import { CanvasData } from '../models/canvasData.js'

const canvasService = getService();

export function getEmptyBoard(req, res) {
    res.status(200).render('../views/index.pug');
}

export async function getCanvasById(req, res) {   
    let canvasId = req.params.canvasId;
    res.status(200).json(await canvasService.getCanvasById(canvasId))
}

export async function createCanvas(req, res) {   
    let canvas = CanvasData.fromJSON(req.body);
}

export async function updateCanvas(req, res) {   
    let canvas = escape(CanvasData.fromJSON(req.body))
}
