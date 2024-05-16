import express from 'express';
import { sendPushNotification } from '../controllers/pushNotifcationController.js';
const router = express.Router();

// Route pour envoyer une notification push
router.get('/send', sendPushNotification);

export default router;
