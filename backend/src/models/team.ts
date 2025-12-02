import mongoose, { Schema, Document } from 'mongoose';
export interface ITeam extends Document {
  name: string;
  members: mongoose.Types.ObjectId[];
  goals?: string;
}
const TeamSchema: Schema = new Schema({
  name: { type: String, required: true },
  members: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  goals: { type: String }
});
export default mongoose.model<ITeam>('Team', TeamSchema);