import express from 'express';
import { sendPushNotification,afficheAlerte } from '../controllers/pushNotifcationController.js';
const router = express.Router();

// Route pour envoyer une notification push
router.get('/send', sendPushNotification);

router.get('/afficheAlerte', afficheAlerte);

export default router;
