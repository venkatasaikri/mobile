import mongoose, { Document, Model, Schema } from 'mongoose';

export interface ITask extends Document {
  title: string;
  description?: string;
  status: string;
  priority: string;
  dueDate?: Date;
  location?: string;
  fileUrl?: string;
  user: mongoose.Types.ObjectId;
}

const TaskSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    status: { type: String, default: 'TODO', enum: ['TODO', 'IN_PROGRESS', 'DONE'] },
    priority: { type: String, default: 'MEDIUM', enum: ['LOW', 'MEDIUM', 'HIGH'] },
    dueDate: { type: Date },
    location: { type: String },
    fileUrl: { type: String },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

export const Task: Model<ITask> =
  mongoose.models.Task || mongoose.model<ITask>('Task', TaskSchema);
