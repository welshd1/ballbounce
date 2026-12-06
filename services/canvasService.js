import { ObjectId } from 'mongodb';
import { dbClient } from '../database/db.js';

const collection = dbClient.db('NewtonCanvas').collection('canvases');

export async function getCanvasById(id) {
  let value = await collection.findOne({ _id: new ObjectId(id) });
  return value;
}

export async function createCanvas(canvas) {

}

export async function updateCanvas(id, canvas) {
  let value = await collection.findOneAndReplace('', canvas); // May need to remove id from canvas
}

export class CanvasService {
  constructor(collection) {
    this.collection = collection;
  }

  async getCanvasById(id) {
    let value = await collection.findOne({ _id: new ObjectId(id) });
    return value;
  }
  
  async createCanvas(canvas) {

  }

  async updateCanvas(canvas) {

  }
}

export function getService() {
  return new CanvasService(dbClient.db('NewtonCanvas').collection('canvases'));
}
