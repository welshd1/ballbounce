import { ObjectId } from 'mongodb';
import { dbClient } from '../database/db.js';

const collection = dbClient.db('NewtonCanvas').collection('canvases');

export async function getCanvasById(id) {
  let value = await collection.findOne({ _id: new ObjectId(id) });
  return value;
}
