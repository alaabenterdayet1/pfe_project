import { BassinModel } from '../models/Bassin.js';
import { IndicateurModel } from '../models/Indicateur.js';

// Fonction pour obtenir les indicateurs de chaque bassin
export async function getLastIndicateursByBassin(req, res) {
    try {
      // Regrouper les indicateurs par bassin et obtenir le dernier indicateur pour chaque bassin
      const latestIndicators = await IndicateurModel.aggregate([
        { $sort: { createdAt: -1 } }, // Trier par date de création en ordre descendant
        {
          $group: {
            _id: '$bassin',
            latestIndicator: { $first: '$$ROOT' } // Obtenir le premier document de chaque groupe (dernier indicateur)
          }
        },
        { $replaceRoot: { newRoot: '$latestIndicator' } } // Remplacer la racine par le dernier indicateur
      ]);
  
      // Récupérer les détails des bassins associés à ces derniers indicateurs
      const bassinsWithIndicateurs = await Promise.all(latestIndicators.map(async (indicator) => {
        const bassin = await BassinModel.findById(indicator.bassin);
        if (bassin) {
          return {
            bassin: bassin.name,
            indicateurs: indicator
          };
        } else {
          // Si aucun bassin n'est trouvé, renvoyer null
          return null;
        }
      }));
  
      // Filtrer les éléments nuls avant de renvoyer la réponse
      const filteredBassinsWithIndicateurs = bassinsWithIndicateurs.filter((item) => item !== null);
  
      return res.status(200).json(filteredBassinsWithIndicateurs);
    } catch (error) {
      console.error('Erreur lors de la récupération des bassins avec leurs indicateurs :', error);
      return res.status(500).json({ message: 'Erreur lors de la récupération des données' });
    }
  }

/*TOGGLE BASSIN STATUS */
/*export async function toggleBassinStatus(bassinId, status) {
    try {
        // Rechercher le bassin dans la base de données par son identifiant
        const bassin = await BassinModel.findById(bassinId);
        
        // Vérifier si le bassin existe
        if (!bassin) {
            throw new Error('Le bassin spécifié n\'existe pas.');
        }

        // Mettre à jour le statut du bassin
        bassin.status = status;

        // Enregistrer les modifications dans la base de données
        const updatedBassin = await bassin.save();

        return updatedBassin;
    } catch (error) {
        console.error('Erreur lors du basculement du statut du bassin :', error);
        throw error;
    }
}*/


//modifier le status de bassin 

export async function toggleBassinStatus(req, res) {
    try {
        // Rechercher le bassin dans la base de données par son identifiant
        const bassin = await BassinModel.findById(req.params.id);

        // Vérifier si le bassin existe
        if (!bassin) {
            return res.status(404).json({ message: 'Le bassin spécifié n\'existe pas.' });
        }

        // Mettre à jour le statut du bassin
        bassin.status = !bassin.status;

        // Enregistrer les modifications dans la base de données
        const updatedBassin = await bassin.save();

        // Renvoyer le bassin mis à jour au format JSON
        return res.json({ message: 'Le statut du bassin a été mis à jour avec succès.', bassin: updatedBassin });
    } catch (error) {
        console.error('Erreur lors du basculement du statut du bassin :', error);
        return res.status(500).json({ message: 'Une erreur est survenue lors du basculement du statut du bassin.' });
    }
}



//afficher les nom de tous les bassins
export async function getAllBassinsNames(req, res) {
    try {
        // Récupérer tous les bassins depuis la base de données
        const bassins = await BassinModel.find({}, 'name');

        // Extraire les noms de chaque bassin
        const bassinNames = bassins.map(bassin => bassin.name);

        // Renvoyer les noms des bassins au format JSON
        res.json(bassinNames);
    } catch (error) {
        console.error('Erreur lors de la récupération des noms de bassins :', error);
        res.status(500).json({ message: 'Une erreur est survenue lors de la récupération des noms de bassins.' });
    }
}





export async function addBassin(req, res) {
    try {
        // Vérifier si le nom du bassin existe déjà dans la base de données
        const existingBassin = await BassinModel.findOne({ name: req.body.name });

        if (existingBassin) {
            // Si le nom du bassin existe déjà, renvoyer un message d'erreur
            return res.status(400).json({ message: 'Le nom du bassin existe déjà.' });
        }

        // Créer une nouvelle instance du modèle Bassin avec les données fournies dans le corps de la requête
        const newBassin = new BassinModel(req.body);
        
        // Enregistrer le nouveau bassin dans la base de données
        const savedBassin = await newBassin.save();

        // Renvoyer le bassin ajouté au format JSON
        res.json({ message: 'Le bassin a été ajouté avec succès.', bassin: savedBassin });
    } catch (error) {
        console.error('Erreur lors de l\'ajout du bassin :', error);
        res.status(500).json({ message: 'Une erreur est survenue lors de l\'ajout du bassin.' });
    }
}
