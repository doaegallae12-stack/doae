import mongoose from 'mongoose';

const classSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g., Grade 10-A
  level: { type: String, required: true }, // e.g., High School
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  schedule: [{
    subject: { type: String },
    day: { type: String },
    time: { type: String },
  }],
}, { timestamps: true });

const Class = mongoose.model('Class', classSchema);
export default Class;
