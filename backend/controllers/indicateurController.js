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
            bassin: bassin,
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
