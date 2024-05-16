import { BassinModel } from '../models/Bassin.js';
import { IndicateurModel } from '../models/Indicateur.js';



// Fonction pour obtenir les indicateurs de chaque bassin
export async function getLastIndicateursByBassin(req, res) {
    const { bassinName } = req.params;

    try {
        // Récupérer tous les indicateurs
        const indicateurs = await IndicateurModel.find();
        
        // Récupérer les détails des bassins associés à ces indicateurs selon le nom de bassin spécifié
        const bassinsWithIndicateurs = await Promise.all(indicateurs.map(async (indicator) => {
            const bassin = await BassinModel.findById(indicator.bassin);
            if (bassin && bassin.name === bassinName) {
                return {
                    bassin: bassin.name,
                    indicateurs: indicator
                };
            } else {
                // Si aucun bassin n'est trouvé ou si ce n'est pas le bon nom de bassin, renvoyer null
                return null;
            }
        }));
        
        // Filtrer les éléments nuls avant de renvoyer la réponse
        const filteredBassinsWithIndicateurs = bassinsWithIndicateurs.filter((item) => item !== null);

        // Si aucun indicateur n'est trouvé pour le bassin spécifié
        if (filteredBassinsWithIndicateurs.length === 0) {
            return res.status(200).json({ message: 'Aucun indicateur trouvé pour ce bassin' });
        }

        // Renvoyer les indicateurs trouvés
        return res.status(200).json(filteredBassinsWithIndicateurs);
    } catch (error) {
        console.error(`Erreur lors de la récupération des indicateurs pour le ${bassinName} :`, error);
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



//Add a new bassin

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

// view all bassins
export async function getAllBassins(req, res) {
  try {
      // Récupérer tous les bassins de la base de données
      const bassins = await BassinModel.find();

      // Renvoyer les bassins au format JSON
      res.json(bassins);
  } catch (error) {
      console.error('Erreur lors de la récupération des bassins :', error);
      res.status(500).json({ message: 'Une erreur est survenue lors de la récupération des bassins.' });
  }
}


//update bassin

export async function updateBassin(req, res) {
  try {
      const { id } = req.params;

      // Rechercher le bassin à mettre à jour par son ID
      const existingBassin = await BassinModel.findById(id);

      if (!existingBassin) {
          return res.status(404).json({ message: 'Bassin introuvable.' });
      }

      // Vérifier si le nom fourni correspond au nom du bassin à exclure ("bassin1" ou "bassin2" dans ce cas)
      if (existingBassin.name === "bassin1" || existingBassin.name === "bassin2") {
          return res.status(400).json({ message: 'Les bassins "bassin1" et "bassin2" ne peuvent pas être modifiés.' });
      }

      // Vérifier si le nouveau nom du bassin existe déjà dans la base de données
      if (req.body.name && req.body.name !== existingBassin.name) {
          const existingBassinByName = await BassinModel.findOne({ name: req.body.name });
          if (existingBassinByName) {
              return res.status(400).json({ message: 'Le nom du bassin existe déjà.' });
          }
      }

      // Mettre à jour les propriétés du bassin avec les données fournies dans le corps de la requête
      Object.assign(existingBassin, req.body);

      // Enregistrer les modifications dans la base de données
      const updatedBassin = await existingBassin.save();

      // Renvoyer le bassin mis à jour au format JSON
      res.json({ message: 'Le bassin a été mis à jour avec succès.', bassin: updatedBassin });
  } catch (error) {
      console.error('Erreur lors de la mise à jour du bassin :', error);
      res.status(500).json({ message: 'Une erreur est survenue lors de la mise à jour du bassin.' });
  }
}


//verifie le bassin ne contient pas des indicateur 
export async function deleteBassin(req, res) {
  try {
      const { bassinId } = req.params;

      // Recherche tous les indicateurs qui ont le bassinId passé en paramètre
      const indicateurs = await IndicateurModel.find({ bassin: bassinId });
      if (indicateurs.length > 0) { // Vérifier si des indicateurs sont associés à ce bassin
          return res.status(400).json({ message: 'Il existe des indicateurs associés à ce bassin, suppression annulée.' });
      }

      const { id } = req.params;
      const { name } = req.body; // Récupérer le nom du bassin à partir du corps de la requête

      // Vérifier si le bassin existe
      const existingBassin = await BassinModel.findById(id);
      if (!existingBassin) {
          return res.status(404).json({ message: 'Bassin introuvable.' });
      }

      // Vérifier si le bassin est protégé contre la suppression
      if (existingBassin.name === "bassin1" || existingBassin.name === "bassin2") {
          return res.status(400).json({ message: 'Les bassins "bassin1" et "bassin2" ne peuvent pas être supprimés.' });
      }

      // Vérifier si le nom fourni correspond au nom du bassin
      if (existingBassin.name !== name) {
          return res.status(400).json({ message: 'Le nom du bassin ne correspond pas.' });
      }

      // Supprimer le bassin
      const deletedBassin = await BassinModel.findByIdAndDelete(id);
      res.json({ message: 'Le bassin a été supprimé avec succès.', bassin: deletedBassin });

  } catch (error) {
      console.error('Erreur lors de la suppression du bassin :', error);
      res.status(500).json({ message: 'Une erreur est survenue lors de la suppression du bassin.' });
  }
}



// verfier si le id de bassin est egale au champs  bassin dans l indcateurs model avec aggrégation

export async function verifyIndicateurs(req, res) {
    try {
        const { id } = req.params;
    
        // Vérifier si le bassin existe
        const existingBassin = await BassinModel.findById(id);
        if (!existingBassin) {
            return res.status(404).json({ message: 'Bassin introuvable.' });
        }
    
        // Vérifier si des indicateurs sont associés à ce bassin
        const indicateurs = await IndicateurModel.aggregate([
            {
                $match: {
                    bassin: existingBassin._id
                }
            }
        ]);
    
        if (indicateurs.length > 0) {
            return res.json({ message: 'Il existe des indicateurs associés à ce bassin.', indicateurs });
        }
    
        return res.json({ message: 'Aucun indicateur trouvé pour ce bassin.' });
    
    } catch (error) {
        console.error('Erreur lors de la vérification des indicateurs pour le bassin :', error);
        res.status(500).json({ message: 'Une erreur est survenue lors de la vérification des indicateurs.' });
    }
}


