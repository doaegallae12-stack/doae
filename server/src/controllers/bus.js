import Bus from '../models/Bus.js';
import Route from '../models/Route.js';
import User from '../models/User.js';
import Notification from '../models/Notification.js';

export const getAllBuses = async (req, res) => {
  try {
    const buses = await Bus.find().populate('driverId routeId');
    res.json(buses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBusById = async (req, res) => {
  try {
    const bus = await Bus.findById(req.params.id).populate('driverId routeId students');
    res.json(bus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateLocation = async (req, res) => {
  const { busId, lat, lng } = req.body;
  try {
    const bus = await Bus.findByIdAndUpdate(busId, {
      currentLocation: { lat, lng },
      lastUpdate: Date.now()
    }, { new: true });

    // Emit socket event for real-time update
    const io = req.app.get('io');
    io.to(`bus-${busId}`).emit('bus-location-update', { lat, lng });

    // Logic for proximity notifications
    // (In a real app, calculate distance to each student's stop)
    
    res.json(bus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createBus = async (req, res) => {
  try {
    const bus = new Bus(req.body);
    await bus.save();
    res.status(201).json(bus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getStudentBus = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const bus = await Bus.findOne({ students: user._id }).populate('routeId driverId');
    res.json(bus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
