import https from 'https'; // Importer le module https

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
