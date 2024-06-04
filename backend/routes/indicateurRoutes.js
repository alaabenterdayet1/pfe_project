import express from 'express';
import { getLastIndicateursByBassin, getAllIndicateursByBassin ,allIndicateursByBassinName, lastIndicateursByBassinName, getLastIndicateursByBassinFrontend, addIndicateur, updateIndicateur, deleteIndicateur, getAllIndicateurs, getIndicateurById, getAllIndicateursByBassinFrontend, getPaginatedIndicateurs } from '../controllers/indicateurController.js';

const router = express.Router();

// Route pour obtenir les indicateurs de chaque bassin
router.get('/lastIndicateursByBassin', getLastIndicateursByBassin);

// Route pour obtenir les indicateurs de chaque bassin et le statut
router.get('/lastIndicateursByBassinFrontend', getLastIndicateursByBassinFrontend);



// Route pour obtenir les indicateurs de chaque bassin et le statut
router.get('/allIndicateursByBassinFrontend', getAllIndicateursByBassinFrontend);

// Route pour obtenir tous les indicateurs de chaque bassin
router.get('/allIndicateursByBassin', getAllIndicateursByBassin);

// Route pour obtenir le dernier indicateur par nom de bassin
//router.get('/lastIndicateurByBassinName/:bassinName', getLastIndicateurByBassinName);

router.get('/LastIndicateursByBassinName/:bassinName', lastIndicateursByBassinName );

router.get('/allIndicateursByBassinName/:bassinName',allIndicateursByBassinName);

// Ajouter un nouveau indicateur
router.post('/addIndicateur', addIndicateur);

// Recuperer les indicateurs paginés
router.get('/getPaginatedIndicateurs', getPaginatedIndicateurs);

// Recuperer les indicateurs
router.get('/getAllIndicateurs', getAllIndicateurs);

// Mettre à jour un indicateur spécifique par son ID
router.put('/updateIndicateur/:id', updateIndicateur);

// Obtenir un indicateur spécifique par son ID
router.get('/getIndicateurById/:id',  getIndicateurById);


// Supprimer un indicateur spécifique par son ID
router.delete('/deleteIndicateur/:indicateurId', deleteIndicateur);

export default router;
