import mongoose, { Schema, Document } from 'mongoose';
export interface IActivity extends Document {
  user: mongoose.Types.ObjectId;
  type: string;
  duration: number; // minutes
  date: Date;
  calories?: number;
}
const ActivitySchema: Schema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, required: true },
  duration: { type: Number, required: true },
  date: { type: Date, default: Date.now },
  calories: { type: Number }
});
export default mongoose.model<IActivity>('Activity', ActivitySchema);