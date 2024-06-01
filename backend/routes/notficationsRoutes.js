import express from 'express';
import { sendPushNotification, afficheAlerte , afficheAlerteNotif } from '../controllers/pushNotifcationController.js';
const router = express.Router();

// Route pour envoyer une notification push
router.get('/send', sendPushNotification);

router.get('/afficheAlerte', afficheAlerte);

router.get('/afficheAlerteNotif', afficheAlerteNotif);


export default router;
