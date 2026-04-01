import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['bus_proximity', 'arrival', 'departure', 'assignment', 'grade', 'announcement'], 
    default: 'announcement' 
  },
  status: { type: String, enum: ['read', 'unread'], default: 'unread' },
}, { timestamps: true });

const Notification = mongoose.model('Notification', notificationSchema);
export default Notification;
