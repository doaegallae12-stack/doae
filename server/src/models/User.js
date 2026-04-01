import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['admin', 'teacher', 'student', 'parent'], 
    default: 'student' 
  },
  phone: { type: String },
  address: { type: String },
  // Role specific fields
  childIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // for parents
  parentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // for students
  classId: { type: mongoose.Schema.Types.ObjectId, ref: 'Class' }, // for students and teachers
  busId: { type: mongoose.Schema.Types.ObjectId, ref: 'Bus' }, // for students
  assignedRoutes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Route' }], // for drivers/admin
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;
