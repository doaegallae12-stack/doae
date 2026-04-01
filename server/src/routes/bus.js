import express from 'express';
import { getAllBuses, getBusById, updateLocation, createBus, getStudentBus } from '../controllers/bus.js';
import { auth, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', auth, authorize(['admin']), getAllBuses);
router.get('/my-bus', auth, getStudentBus);
router.get('/:id', auth, getBusById);
router.post('/location', auth, updateLocation);
router.post('/', auth, authorize(['admin']), createBus);

export default router;
