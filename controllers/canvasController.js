import { getCanvasById as getCanvasByIdFromDb } from '../services/canvasService.js';

export function getEmptyBoard(req, res) {
    res.status(200).render('../views/index.pug');
}

export async function getCanvasById(req, res) {   
    res.status(200).json(await getCanvasByIdFromDb('6b0c5f17c98aa091bcbed308'))
}