import express from 'express';
import { getLastIndicateursByBassin, getAllIndicateursByBassin ,allIndicateursByBassinName, lastIndicateursByBassinName } from '../controllers/indicateurController.js';

const router = express.Router();

// Route pour obtenir les indicateurs de chaque bassin
router.get('/lastIndicateursByBassin', getLastIndicateursByBassin);

// Route pour obtenir tous les indicateurs de chaque bassin
router.get('/allIndicateursByBassin', getAllIndicateursByBassin);

// Route pour obtenir le dernier indicateur par nom de bassin
//router.get('/lastIndicateurByBassinName/:bassinName', getLastIndicateurByBassinName);

router.get('/LastIndicateursByBassinName/:bassinName', lastIndicateursByBassinName );

router.get('/allIndicateursByBassinName/:bassinName',allIndicateursByBassinName);



export default router;
