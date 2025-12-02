import mongoose, { Schema, Document } from 'mongoose';
export interface IUser extends Document {
  name: string;
  email: string;
  role: 'student' | 'teacher';
  password: string;
  profileImage?: string;
  team?: mongoose.Types.ObjectId;
}
const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ['student', 'teacher'], required: true },
  password: { type: String, required: true },
  profileImage: { type: String },
  team: { type: Schema.Types.ObjectId, ref: 'Team' }
});
export default mongoose.model<IUser>('User', UserSchema);