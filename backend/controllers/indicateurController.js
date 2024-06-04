import { IndicateurModel } from "../models/Indicateur.js";
import { BassinModel } from "../models/Bassin.js";

// Fonction pour obtenir les indicateurs de chaque bassin
export async function getLastIndicateursByBassin(req, res) {
  try {
    // Regrouper les indicateurs par bassin et obtenir le dernier indicateur pour chaque bassin
    const latestIndicators = await IndicateurModel.aggregate([
      { $sort: { createdAt: -1 } }, // Trier par date de création en ordre descendant
      {
        $group: {
          _id: "$bassin",
          latestIndicator: { $first: "$$ROOT" }, // Obtenir le premier document de chaque groupe (dernier indicateur)
        },
      },
      { $replaceRoot: { newRoot: "$latestIndicator" } }, // Remplacer la racine par le dernier indicateur
    ]);

    // Récupérer les détails des bassins associés à ces derniers indicateurs
    const bassinsWithIndicateurs = await Promise.all(
      latestIndicators.map(async (indicator) => {
        const bassin = await BassinModel.findById(indicator.bassin);
        if (bassin) {
          return {
            bassin: bassin.name,
            indicateurs: indicator,
          };
        } else {
          // Si aucun bassin n'est trouvé, renvoyer null
          return null;
        }
      })
    );

    // Filtrer les éléments nuls avant de renvoyer la réponse
    const filteredBassinsWithIndicateurs = bassinsWithIndicateurs.filter(
      (item) => item !== null
    );

    return res.status(200).json(filteredBassinsWithIndicateurs);
  } catch (error) {
    console.error(
      "Erreur lors de la récupération des bassins avec leurs indicateurs :",
      error
    );
    return res
      .status(500)
      .json({ message: "Erreur lors de la récupération des données" });
  }
}

// Fonction pour obtenir les informations du bassin et ses indicateurs pour le frontend
export async function getLastIndicateursByBassinFrontend(req, res) {
  // Create a transporter object using the default SMTP transport
  try {
    // Regrouper les indicateurs par bassin et obtenir le dernier indicateur pour chaque bassin
    const bassins = await BassinModel.find();
    const indicateurs = await IndicateurModel.find().sort({ createdAt: -1 });

    // Récupérer les détails des bassins associés à ces derniers indicateurs
    const bassinsWithIndicateurs = await Promise.all(
      bassins.map(async (bassin) => {
        console.log(bassin._id.toString());
        const indicateursForBassin = indicateurs.filter(
          (indicator) => indicator.bassin.toString() === bassin._id.toString()
        );
        if (indicateurs) {
          return {
            bassin: bassin,
            indicateurs: indicateursForBassin[0],
          };
        } else {
          // Si aucun bassin n'est trouvé, renvoyer null
          return null;
        }
      })
    );

    // Filtrer les éléments nuls avant de renvoyer la réponse
    const filteredBassinsWithIndicateurs = bassinsWithIndicateurs.filter(
      (item) => item !== null
    );

    return res.status(200).json(filteredBassinsWithIndicateurs);
  } catch (error) {
    console.error(
      "Erreur lors de la récupération des bassins avec leurs indicateurs :",
      error
    );
    return res
      .status(500)
      .json({ message: "Erreur lors de la récupération des données" });
  }
}

// Fonction pour obtenir les informations du bassin et ses indicateurs pour le frontend
export async function getAllIndicateursByBassinFrontend(req, res) {
  // Create a transporter object using the default SMTP transport
  try {
    // Regrouper les indicateurs par bassin et obtenir le dernier indicateur pour chaque bassin
    const bassins = await BassinModel.find();
    // Get today's date
    const filteredDate = new Date(req.query.date);

    // Set the time to the start of the day
    const startOfDay = new Date(filteredDate);
    startOfDay.setHours(0, 0, 0, 0);

    // Set the time to the end of the day
    const endOfDay = new Date(filteredDate);
    endOfDay.setHours(23, 59, 59, 999);

    // Find indicateurs created on the specified date
    const indicateurs = await IndicateurModel.find({
      createdAt: { $gte: startOfDay, $lte: endOfDay }
    }).sort({ createdAt: -1 });

    // Récupérer les détails des bassins associés à ces derniers indicateurs
    const bassinsWithIndicateurs = await Promise.all(
      bassins.map(async (bassin) => {
        const indicateursForBassin = indicateurs.filter(
          (indicator) => indicator.bassin.toString() === bassin._id.toString()
        );
        if (indicateurs) {
          return {
            bassin: bassin,
            indicateurs: indicateursForBassin,
          };
        } else {
          // Si aucun bassin n'est trouvé, renvoyer null
          return null;
        }
      })
    );

    // Filtrer les éléments nuls avant de renvoyer la réponse
    const filteredBassinsWithIndicateurs = bassinsWithIndicateurs.filter(
      (item) => item !== null
    );

    return res.status(200).json(filteredBassinsWithIndicateurs);
  } catch (error) {
    console.error(
      "Erreur lors de la récupération des bassins avec leurs indicateurs :",
      error
    );
    return res
      .status(500)
      .json({ message: "Erreur lors de la récupération des données" });
  }
}

export async function getAllIndicateursByBassin(req, res) {
  try {
    // Regrouper les indicateurs par bassin et obtenir tous les indicateurs pour chaque bassin
    const allIndicators = await IndicateurModel.aggregate([
      { $sort: { createdAt: -1 } }, // Trier par date de création en ordre descendant
      {
        $group: {
          _id: "$bassin",
          indicateurs: { $push: "$$ROOT" }, // Obtenir tous les documents de chaque groupe (indicateurs de chaque bassin)
        },
      },
    ]);

    // Récupérer les détails des bassins associés à ces indicateurs
    const bassinsWithIndicateurs = await Promise.all(
      allIndicators.map(async (indicatorsGroup) => {
        const bassin = await BassinModel.findById(indicatorsGroup._id);
        if (bassin) {
          return {
            bassin: bassin.name,
            indicateurs: indicatorsGroup.indicateurs,
          };
        } else {
          // Si aucun bassin n'est trouvé, renvoyer null
          return null;
        }
      })
    );

    // Filtrer les éléments nuls avant de renvoyer la réponse
    const filteredBassinsWithIndicateurs = bassinsWithIndicateurs.filter(
      (item) => item !== null
    );

    return res.status(200).json(filteredBassinsWithIndicateurs);
  } catch (error) {
    console.error(
      "Erreur lors de la récupération des indicateurs pour chaque bassin :",
      error
    );
    return res
      .status(500)
      .json({ message: "Erreur lors de la récupération des données" });
  }
}

/*export async function lastIndicateursByBassinName(req, res) {
  try {
    // Récupérer tous les indicateurs
    const indicateurs = await IndicateurModel.find();
    
    // Récupérer les détails des bassins associés à ces indicateurs selon le nom de bassin spécifié
    const bassinsWithIndicateurs = await Promise.all(indicateurs.map(async (indicator) => {
      const bassin = await BassinModel.findById(indicator.bassin);
      if (bassin && bassin.name === "bassin n°1") {
        return {
          bassin: bassin.name,
          indicateurs: indicator
        };
      } else {
        // Si aucun bassin n'est trouvé ou si ce n'est pas "bassin1", renvoyer null
        return null;
      }
    }));
    
    // Filtrer les éléments nuls avant de renvoyer la réponse
    const filteredBassinsWithIndicateurs = bassinsWithIndicateurs.filter((item) => item !== null);
    return res.status(200).json(filteredBassinsWithIndicateurs);
  } catch (error) {
    console.error('Erreur lors de la récupération des indicateurs pour le bassin1 :', error);
    return res.status(500).json({ message: 'Erreur lors de la récupération des données' });
  }
}*/

/*export async function lastIndicateursByBassinName(req, res) {
  const { bassinName } = req.params;
  
  try {
    // Récupérer tous les indicateurs
    const indicateurs = await IndicateurModel.find().sort({ createdAt: -1, updatedAt: -1 }).limit(1);
    
    // Récupérer les détails du bassin associé à cet indicateur selon le nom de bassin spécifié
    const bassin = await BassinModel.findOne({ name: bassinName });
    
    if (!bassin) {
      return res.status(404).json({ message: "Bassin not found" });
    }
    
    return res.status(200).json({
      bassin: bassin.name,
      indicateurs: indicateurs.length > 0 ? indicateurs[0] : null
    });
  } catch (error) {
    console.error(`Error fetching indicators for bassin ${bassinName}:`, error);
    return res.status(500).json({ message: 'Error fetching data' });
  }
}
*/
// Fonction pour obtenir le dernier indicateur par nom de bassin
export async function lastIndicateursByBassinName(req, res) {
  const { bassinName } = req.params;

  try {
    // Récupérer tous les indicateurs par l ObjectId de bassin
    const indicateurs = await IndicateurModel.find();

    // Récupérer les détails du bassin associé à cet indicateur selon le nom de bassin spécifié
    const bassin = await BassinModel.findOne({ name: bassinName });

    if (!bassin) {
      return res.status(404).json({ message: "Bassin not found" });
    }
    // Récupérer les indicateurs pour le bassin spécifié
    const indicateursForBassin = indicateurs.filter(
      (indicator) => indicator.bassin.toString() === bassin._id.toString()
    );
    // Récupérer le dernier indicateur
    const latestIndicator = indicateursForBassin.sort(
      (a, b) => b.createdAt - a.createdAt
    )[0];
    return res.status(200).json({
      bassin: bassin.name,
      indicateurs: latestIndicator,
    });
  } catch (error) {
    console.error(
      `Erreur lors de la récupération des indicateurs pour le ${bassinName} :`,
      error
    );
    return res
      .status(500)
      .json({ message: "Erreur lors de la récupération des données" });
  }
}

// Fonction pour obtenir tous  les indicateurs de chaque bassin
export async function allIndicateursByBassinName(req, res) {
  const { bassinName } = req.params;

  try {
    // Récupérer tous les indicateurs
    const indicateurs = await IndicateurModel.find();

    // Récupérer les détails des bassins associés à ces indicateurs selon le nom de bassin spécifié
    const bassinsWithIndicateurs = await Promise.all(
      indicateurs.map(async (indicator) => {
        const bassin = await BassinModel.findById(indicator.bassin);
        if (bassin && bassin.name === bassinName) {
          return {
            bassin: bassin.name,
            indicateurs: indicator,
          };
        } else {
          // Si aucun bassin n'est trouvé ou si ce n'est pas le bon nom de bassin, renvoyer null
          return null;
        }
      })
    );

    // Filtrer les éléments nuls avant de renvoyer la réponse
    const filteredBassinsWithIndicateurs = bassinsWithIndicateurs.filter(
      (item) => item !== null
    );
    return res.status(200).json(filteredBassinsWithIndicateurs);
  } catch (error) {
    console.error(
      `Erreur lors de la récupération des indicateurs pour le ${bassinName} :`,
      error
    );
    return res
      .status(500)
      .json({ message: "Erreur lors de la récupération des données" });
  }
}

export async function deleteIndicateur(req, res) {
  try {
    const { indicateurId } = req.params;

    // Vérifier si le indicateur existe
    const existingIndicateur = await IndicateurModel.findById(indicateurId);
    if (!existingIndicateur) {
      return res.status(404).json({ message: "Indicateur introuvable." });
    }

    // Supprimer le indicateur
    const deletedIndicateur = await IndicateurModel.findByIdAndDelete(
      indicateurId
    );
    res.json({
      message: "Le indicateur a été supprimé avec succès.",
      indicateur: deletedIndicateur,
    });
  } catch (error) {
    console.error("Erreur lors de la suppression du indicateur :", error);
    res.status(500).json({
      message: "Une erreur est survenue lors de la suppression du indicateur.",
    });
  }
}

export async function updateIndicateur(req, res) {
  try {
    const { id } = req.params;

    // Rechercher le indicateur à mettre à jour par son ID
    const existingIndicateur = await IndicateurModel.findById(id);

    if (!existingIndicateur) {
      return res.status(404).json({ message: "Indicateur introuvable." });
    }

    // Mettre à jour les propriétés du indicateur avec les données fournies dans le corps de la requête
    Object.assign(existingIndicateur, req.body);

    // Enregistrer les modifications dans la base de données
    const updatedIndicateur = await existingIndicateur.save();

    // Renvoyer le indicateur mis à jour au format JSON
    res.json({
      message: "Le indicateur a été mis à jour avec succès.",
      indicateur: updatedIndicateur,
    });
  } catch (error) {
    console.error("Erreur lors de la mise à jour du indicateur :", error);
    res.status(500).json({
      message: "Une erreur est survenue lors de la mise à jour du indicateur.",
    });
  }
}

export async function addIndicateur(req, res) {
  try {
    console.log(req.body);
    // Créer une nouvelle instance du modèle Indicateur avec les données fournies dans le corps de la requête
    const newIndicateur = new IndicateurModel(req.body);
    console.log(newIndicateur);

    // Enregistrer le nouveau indicateur dans la base de données
    const savedIndicateur = await newIndicateur.save();

    // Renvoyer le indicateur ajouté au format JSON
    res.json({
      message: "Le indicateur a été ajouté avec succès.",
      indicateur: savedIndicateur,
    });
  } catch (error) {
    console.error("Erreur lors de l'ajout du indicateur :", error);
    res.status(500).json({
      message: "Une erreur est survenue lors de l'ajout du indicateur.",
    });
  }
}

export async function getAllIndicateurs(req, res) {
  try {
    // Get page and limit from query params, with default values

    // Find the documents with pagination
    const indicateurs = await IndicateurModel.find().sort({ createdAt: -1 })

    // Fetch the corresponding bassins for each indicateur
    const bassinsWithIndicateurs = await Promise.all(
      indicateurs.map(async (indicator) => {
        const bassin = await BassinModel.findById(indicator.bassin);
        if (bassin) {
          return {
            bassin: bassin.name,
            indicateurs: indicator,
          };
        } else {
          return null;
        }
      })
    );

    // Filter out any null values (in case no bassin was found)
    const filteredBassinsWithIndicateurs = bassinsWithIndicateurs.filter(
      (item) => item !== null
    );

    // Return the paginated result along with total count
    res.json(filteredBassinsWithIndicateurs,
    );
  } catch (error) {
    console.error("Erreur lors de l'ajout du indicateur :", error);
    res.status(500).json({
      message: "Une erreur est survenue lors de l'ajout du indicateur.",
    });
  }
}

export async function getPaginatedIndicateurs(req, res) {
  try {
    // Get page and limit from query params, with default values
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    // Calculate the number of documents to skip
    const skip = (page - 1) * limit;

    // Get the total number of documents
    const totalIndicateurs = await IndicateurModel.countDocuments();

    // Find the documents with pagination
    const indicateurs = await IndicateurModel.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    // Fetch the corresponding bassins for each indicateur
    const bassinsWithIndicateurs = await Promise.all(
      indicateurs.map(async (indicator) => {
        const bassin = await BassinModel.findById(indicator.bassin);
        if (bassin) {
          return {
            bassin: bassin.name,
            indicateurs: indicator,
          };
        } else {
          return null;
        }
      })
    );

    // Filter out any null values (in case no bassin was found)
    const filteredBassinsWithIndicateurs = bassinsWithIndicateurs.filter(
      (item) => item !== null
    );

    // Return the paginated result along with total count
    res.json({
      message: "Le indicateur a été ajouté avec succès.",
      totalIndicateurs,
      page,
      limit,
      indicateurs: filteredBassinsWithIndicateurs,
    });
  } catch (error) {
    console.error("Erreur lors de l'ajout du indicateur :", error);
    res.status(500).json({
      message: "Une erreur est survenue lors de l'ajout du indicateur.",
    });
  }
}

// view indicateur by id
export async function getIndicateurById(req, res) {
  try {
    const { id } = req.params;
    const indicateur = await IndicateurModel.findById(id);

    // Renvoyer l'indicateur au format JSON
    res.json(indicateur);
  } catch (error) {
    console.error("Erreur lors de la récupération des indicateurs :", error);
    res.status(500).json({
      message: "Une erreur est survenue lors de la récupération des bassins.",
    });
  }
}
