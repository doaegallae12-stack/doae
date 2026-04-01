import mongoose from 'mongoose';

const routeSchema = new mongoose.Schema({
  routeName: { type: String, required: true },
  stops: [{
    name: { type: String, required: true },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    order: { type: Number, required: true },
  }],
  busId: { type: mongoose.Schema.Types.ObjectId, ref: 'Bus' },
}, { timestamps: true });

const Route = mongoose.model('Route', routeSchema);
export default Route;
