import express from 'express';

import { getAllBassinsNames,addBassin,toggleBassinStatus} from '../controllers/bassinController.js';

const router = express.Router();

// Route pour obtenir les indicateurs de chaque bassin
//router.get('/lastIndicateursByBassin', getLastIndicateursByBassin);

//get all bassins names

router.get('/allBassinsNames', getAllBassinsNames);
//add a new bassin
router.post('/addBassin', addBassin);
//toggle bassin status
router.put('/toggleBassinStatus', toggleBassinStatus);





export default router;
