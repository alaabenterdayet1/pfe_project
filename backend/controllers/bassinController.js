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
        bassin.status = bassin.status == 'active' ? 'inactive' : 'active'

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
        const existingBassin = await BassinModel.findOne({ name: { $regex: new RegExp(req.body.name, 'i') } });

        if (existingBassin) {
            // Si le nom du bassin existe déjà, renvoyer un message d'erreur
            return res.status(400).json({ error: 'Le nom du bassin existe déjà.' });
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
      if (existingBassin.name === "bassin1" || existingBassin.name === "bassin2" || existingBassin.name === "bassin3") {
          return res.status(400).json({ message: 'Les bassins "bassin1" et "bassin2 et bassin3 " ne peuvent pas être modifiés.' });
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
      if (existingBassin.name === "bassin1" || existingBassin.name === "bassin2"  || existingBassin.name === "bassin3") {
          return res.status(400).json({ message: 'Vous ne peuvez pas suprrimer ce bassin.' });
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




// Fonction pour afficher des alertes en fonction des indicateurs des bassins
export async function afficheAlerte(req, res) {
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
            }
            return null; // Si aucun bassin n'est trouvé, renvoyer null
        }));

        // Filtrer les éléments nuls avant de procéder
        const filteredBassinsWithIndicateurs = bassinsWithIndicateurs.filter((item) => item !== null);

        // Vérifier les indicateurs et préparer les messages d'alerte
        const alertes = filteredBassinsWithIndicateurs.map(({ bassin, indicateurs }) => {
            const messages = [];

            if (indicateurs.pH < 7) {
                messages.push('pH trop bas');
            } else if (indicateurs.pH > 8) {
                messages.push('pH trop élevé');
            } else if (indicateurs.pH < 7.5) {
                messages.push('pH bas');
            } else if (indicateurs.pH > 7.5) {
                messages.push('pH élevé');
            }

            if (indicateurs.salt >= 40) {
                messages.push('Sel trop élevé');
            } else if (indicateurs.salt >= 30) {
                messages.push('Sel élevé');
            } else if (indicateurs.salt < 10) {
                messages.push('Sel trop bas');
            } else if (indicateurs.salt < 20) {
                messages.push('Sel bas');
            }

            if (indicateurs.temperature < 14) {
                messages.push('Température trop basse');
            } else if (indicateurs.temperature > 20) {
                messages.push('Température trop élevée');
            } else if (indicateurs.temperature < 16) {
                messages.push('Température basse');
            } else if (indicateurs.temperature > 18) {
                messages.push('Température élevée');
            }

            if (indicateurs.nitrate >= 8.0) {
                messages.push('Nitrate trop élevé');
            } else if (indicateurs.nitrate >= 6.0) {
                messages.push('Nitrate élevé');
            }

            if (indicateurs.nitrite >= 0.8) {
                messages.push('Nitrite trop élevé');
            } else if (indicateurs.nitrite >= 0.5) {
                messages.push('Nitrite élevé');
            }

            if (messages.length > 0) {
                return {
                    bassin,
                    messages: [`Vidange nécessaire:`, ...messages]
                };
            } else {
                return {
                    bassin,
                    messages: ['Pas de vidange nécessaire']
                };
            }
        });

        return res.status(200).json(alertes);
    } catch (error) {
        console.error('Erreur lors de l\'affichage des alertes :', error);
        return res.status(500).json({ message: 'Erreur lors de la récupération des données' });
    }
}


export async function deleteBassinById(req, res) {
  try {
    const { bassinId } = req.params;

    // Recherche tous les indicateurs qui ont le bassinId passé en paramètre
    const indicateurs = await IndicateurModel.find({ bassin: bassinId });
    if (indicateurs.length > 0) {
      // Vérifier si des indicateurs sont associés à ce bassin
      return res.status(400).json({
        message:
          "Il existe des indicateurs associés à ce bassin, suppression annulée.",
      });
    }

    // Vérifier si le bassin existe
    const existingBassin = await BassinModel.findById(bassinId);
    if (!existingBassin) {
      return res.status(404).json({ message: "Bassin introuvable." });
    }

    // Vérifier si le bassin est protégé contre la suppression
    if (
      existingBassin.name === "bassin1" ||
      existingBassin.name === "bassin2" || 
      existingBassin.name === "bassin3"
    ) {
      return res.status(400).json({
        message:
          'Les bassins "bassin1", "bassin2" et "bassin3" ne peuvent pas être supprimés.',
      });
    }

    // Supprimer le bassin
    const deletedBassin = await BassinModel.findByIdAndDelete(bassinId);
    res.json({
      message: "Le bassin a été supprimé avec succès.",
      bassin: deletedBassin,
    });
  } catch (error) {
    console.error("Erreur lors de la suppression du bassin :", error);
    res.status(500).json({
      message: "Une erreur est survenue lors de la suppression du bassin.",
    });
  }
}

export async function getBassinById(req, res) {
  try {
    const { id } = req.params;
    console.log(id);
    // Récupérer tous les bassins de la base de données
    const bassin = await BassinModel.findById(id);

    // Renvoyer les bassins au format JSON
    res.json(bassin);
  } catch (error) {
    console.error("Erreur lors de la récupération des bassins :", error);
    res.status(500).json({
      message: "Une erreur est survenue lors de la récupération des bassins.",
    });
  }
}