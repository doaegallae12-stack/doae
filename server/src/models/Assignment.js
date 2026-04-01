import mongoose from 'mongoose';

const assignmentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  subject: { type: String, required: true },
  classId: { type: mongoose.Schema.Types.ObjectId, ref: 'Class' },
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  dueDate: { type: Date, required: true },
  fileUrl: { type: String }, // optional lesson file
}, { timestamps: true });

const Grade = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  assignmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Assignment' },
  score: { type: Number, required: true },
  feedback: { type: String },
  date: { type: Date, default: Date.now },
}, { timestamps: true });

const Assignment = mongoose.model('Assignment', assignmentSchema);
const GradeModel = mongoose.model('Grade', Grade);

export { Assignment, GradeModel as Grade };
