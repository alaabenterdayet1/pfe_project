import express from 'express';
import { getLastIndicateursByBassin, getAllIndicateursByBassin ,  afficherIndicateursPourBassin2 , afficherIndicateursPourBassin1} from '../controllers/indicateurController.js';

const router = express.Router();

// Route pour obtenir les indicateurs de chaque bassin
router.get('/lastIndicateursByBassin', getLastIndicateursByBassin);

// Route pour obtenir tous les indicateurs de chaque bassin
router.get('/allIndicateursByBassin', getAllIndicateursByBassin);

// Route pour obtenir le dernier indicateur par nom de bassin
//router.get('/lastIndicateurByBassinName/:bassinName', getLastIndicateurByBassinName);

router.get('/LastIndicateursByBassinName/:bassinName',  afficherIndicateursPourBassin2);

router.get('/allIndicateursByBassinName/:bassinName', afficherIndicateursPourBassin1);



export default router;
