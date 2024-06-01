import https from 'https'; // Importer le module https
import { BassinModel } from '../models/Bassin.js';
import { IndicateurModel } from '../models/Indicateur.js';



const ONE_SIGNAL_APP_CONFIG = {
    APP_ID: 'c3ea7c64-0038-489f-825b-36a8192ef3a7',
    API_KEY: 'NDQ5MTFhNDEtODI5Ny00MzdkLTgzNDMtZjk3Njg0MzU2ZDgw',
};

export async function sendPushNotification(req, res) {
    try {
        const message = {
            app_id: ONE_SIGNAL_APP_CONFIG.APP_ID,
            contents: { "en": "TEST PUSH NOTIFICATION" },
            included_segments: ["All"],
            content_available: true,
            small_icon: "ic_stat_onesignal_default",
            data: {
                PushTitle: "Test Notification",
            }
        };

        const headers = {
            "Content-Type": "application/json; charset=utf-8",
            "Authorization": `Basic ${ONE_SIGNAL_APP_CONFIG.API_KEY}`,
        };
        const options = {
            host: "onesignal.com",
            port: 443,
            path: "/api/v1/notifications",
            method: "POST",
            headers: headers
        };
        const request = https.request(options, function (response) {
            let responseData = ''; // Variable pour stocker les données de réponse
            response.on('data', function (data) {
                responseData += data; // Ajouter les données de réponse
            });
            response.on('end', function () {
                const notificationData = JSON.parse(responseData);
                console.log(notificationData); // Afficher les données de la notification
                // Vous pouvez maintenant utiliser les données de la notification comme vous le souhaitez
            });
        });
        request.on('error', function (e) {
            console.log("ERROR:");
            console.log(e);
            // return callback(e);
        });
        request.write(JSON.stringify(message));
        request.end();

        console.log('Notification envoyée avec succès');
        return res.status(200).json({ message: 'Notification envoyée avec succès', notification: message }); // Retourner le contenu de la notification dans la réponse JSON
    } catch (error) {
        console.error('Erreur lors de l\'envoi de la notification :', error);
        return res.status(500).json({ message: 'Erreur lors de l\'envoi de la notification' });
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
            let issuesCount = 0;

            if (indicateurs.pH < 5.5) {
                messages.push('pH trop bas');
                issuesCount++;
            } else if (indicateurs.pH > 9) {
                messages.push('pH trop élevé');
                issuesCount++;
            } else if (indicateurs.pH < 6.5) {
                messages.push('pH bas');
                issuesCount++;
            } else if (indicateurs.pH > 8) {
                messages.push('pH élevé');
                issuesCount++;
            }

            if (indicateurs.salt >= 35) {
                messages.push('Sel trop élevé');
                issuesCount++;
            } else if (indicateurs.salt >= 25) {
                messages.push('Sel élevé');
                issuesCount++;
            } else if (indicateurs.salt < 5) {
                messages.push('Sel trop bas');
                issuesCount++;
            } 

            if (indicateurs.temperature < 14) {
                messages.push('Température trop basse');
                messages.push('Nb : Il faut ouvrir le chauffage');
            } else if (indicateurs.temperature > 45) {
                messages.push('Température trop élevée');
            } else if (indicateurs.temperature < 18) {
                messages.push('Température basse');
            } else if (indicateurs.temperature > 37) {
                messages.push('Température élevée');
            }

            if (indicateurs.nitrate >= 8.0) {
                messages.push('Nitrate trop élevé');
                issuesCount++;
            } else if (indicateurs.nitrate >= 6.0) {
                messages.push('Nitrate élevé');
                issuesCount++;
            }

            if (indicateurs.nitrite >= 0.8) {
                messages.push('Nitrite trop élevé');
                issuesCount++;
            } else if (indicateurs.nitrite >= 0.5) {
                messages.push('Nitrite élevé');
                issuesCount++;
            }

            const alertMessage = issuesCount >= 2
                ? `Vidange nécessaire: ${issuesCount} issues détectées`
                : `Pas de vidange nécessaire: ${issuesCount} issues détectées`;

            return {
                bassin,
                messages: [alertMessage, ...messages]
            };
        });

        return res.status(200).json(alertes);
    } catch (error) {
        console.error('Erreur lors de l\'affichage des alertes :', error);
        return res.status(500).json({ message: 'Erreur lors de la récupération des données' });
    }
}

// affiche alerte notife
export async function afficheAlerteNotif(req, res) {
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

        // Initialiser le compteur total des problèmes détectés
        let totalIssuesCount = -1;

        // Vérifier les indicateurs et compter les problèmes détectés pour chaque bassin
        filteredBassinsWithIndicateurs.forEach(({ bassin, indicateurs }) => {
            let issuesCount = 0;

            if (indicateurs.pH < 5.5 || indicateurs.pH > 9 || (indicateurs.pH < 6.5 && indicateurs.pH >= 5.5) || (indicateurs.pH > 8 && indicateurs.pH <= 9)) {
                issuesCount++;
            }

            if (indicateurs.salt >= 35 || (indicateurs.salt >= 25 && indicateurs.salt < 35) || indicateurs.salt < 5 || (indicateurs.salt < 1 && indicateurs.salt >= 5)) {
                issuesCount++;
            }

            if (indicateurs.temperature < 14 || indicateurs.temperature > 45 || (indicateurs.temperature < 18 && indicateurs.temperature >= 14) || (indicateurs.temperature > 37 && indicateurs.temperature <= 45)) {
                issuesCount++;
            }

            if (indicateurs.nitrate >= 8.0 || (indicateurs.nitrate >= 6.0 && indicateurs.nitrate < 8.0)) {
                issuesCount++;
            }

            if (indicateurs.nitrite >= 0.8 || (indicateurs.nitrite >= 0.5 && indicateurs.nitrite < 0.8)) {
                issuesCount++;
            }

            // Ajouter le nombre de problèmes de ce bassin au total
            totalIssuesCount += issuesCount;
        });

        // Retourner le nombre total de problèmes détectés
        return res.status(200).json({ totalIssuesCount });
    } catch (error) {
        console.error('Erreur lors de l\'affichage des alertes :', error);
        return res.status(500).json({ message: 'Erreur lors de la récupération des données' });
    }
}