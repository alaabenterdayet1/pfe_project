import express from 'express';
import { getAllBassinsNames, addBassin, toggleBassinStatus,  getAllBassins, updateBassin, deleteBassin,verifyIndicateurs,getLastIndicateursByBassin } from '../controllers/bassinController.js';

const router = express.Router();

// Obtenir tous les noms des bassins
router.get('/allBassinsNames', getAllBassinsNames);

// Ajouter un nouveau bassin
router.post('/addBassin', addBassin);

// Basculer l'état du bassin
router.put('/toggleBassinStatus/:id', toggleBassinStatus);

// Obtenir un bassin spécifique par son ID
router.get('/getAllBassins',  getAllBassins);

// Mettre à jour un bassin spécifique par son ID
router.put('/updateBassin/:id', updateBassin);

// Supprimer un bassin spécifique par son ID
router.delete('/deleteBassin/:id', deleteBassin);

// Vérifier les indicateurs pour chaque bassin
router.get('/verifyIndicateurs/:id', verifyIndicateurs);

// Obtenir le dernier indicateur pour chaque bassin

router.get('/getLastIndicateursByBassin/:bassinName', getLastIndicateursByBassin);

export default router;
