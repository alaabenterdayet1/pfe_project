var mqtt = require('mqtt');
var mongoose = require('mongoose');

// Spécifier le nom de la base de données
const dbName = 'pfe_project';

// Se connecter à MongoDB Atlas (gestion des erreurs incluse)
mongoose.connect(`mongodb+srv://redchiken56:a23861463@cluster0.zi2wv1r.mongodb.net/${dbName}`, {
  // useNewUrlParser: true,
  // useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected successfully!'))
.catch(err => console.error('Erreur de connexion à MongoDB :', err));

// Définir le schéma des données avec la propriété niveau
var indicateurSchema = new mongoose.Schema({
  temperature: Number,
  pH: Number,
  level: String,
  nitrate: Number,
  nitrite: Number,
  salt: Number,
  createdAt: { type: Date, default: () => Date.now() + 3600000 }, // Ajouter 1 heure pour obtenir l'heure locale
  bassin: String // ID du bassin défini dynamiquement
});

var Indicateur = mongoose.model('Indicateur', indicateurSchema);

var options = {
  host: '1389f1231a0544a58bf53b82c94e664d.s1.eu.hivemq.cloud',
  port: 8883,
  protocol: 'mqtts',
  username: 'Ali nouh',
  password: 'Aliali12345',
};

// Initialiser le client MQTT
var client = mqtt.connect(options);

// Fonction pour générer une valeur aléatoire dans une plage spécifiée
function generateRandomValue(min, max) {
  return parseFloat((Math.random() * (max - min) + min).toFixed(1));
}


// Objets pour stocker les dernières valeurs de niveau, de température et de pH pour chaque bassin
var latestLevelValues = {
  bassin1: "",
  bassin2: "",
  bassin3: "",
};

var latestTemperatureValues = {
  bassin1: 0,
  bassin2: 0,
  bassin3: 0
};

var latestPHValues = {
  bassin1: 0,
  bassin2: 0,
  bassin3: 0
};

// Configurer les rappels
client.on('connect', function () {
  console.log('Connected to MQTT Broker');
});

client.on('error', function (error) {
  console.error('Erreur MQTT :', error);
});

client.on('message', function (topic, message) {
  console.log('Received message :', topic, message.toString());

  const bassinTopicRegex = /(bassin\d+)\/(temperature|ph|niveau)/;
  const match = topic.match(bassinTopicRegex);

  if (match) {
    const bassin = match[1];
    const type = match[2];
    const bassinIds = {
      bassin1: "6611568f6b2565b1b92142ca",
      bassin2: "661156e06b2565b1b92142cc",
      bassin3: "6611571e6b2565b1b92142cd"
    };

    try {
      // Générer aléatoirement les valeurs de nitrate, nitrite et sel
      var nitrateValue = generateRandomValue(5, 15);
      var nitriteValue = generateRandomValue(0, 1);
      var saltValue = generateRandomValue(10, 20);

      // Ajouter ces valeurs à l'objet newIndicateurData
      let newIndicateurData = {
        bassin: bassinIds[bassin],
        level: latestLevelValues[bassin],
        temperature: latestTemperatureValues[bassin],
        pH: latestPHValues[bassin],
        nitrate: nitrateValue,
        nitrite: nitriteValue,
        salt: saltValue
      };

      if (type === 'temperature') {
        latestTemperatureValues[bassin] = parseFloat(message.toString());
        newIndicateurData.temperature = latestTemperatureValues[bassin];
      } else if (type === 'ph') {
        latestPHValues[bassin] = parseFloat(message.toString());
        newIndicateurData.pH = latestPHValues[bassin];
      } else if (type === 'niveau') {
        latestLevelValues[bassin] = message.toString();
        newIndicateurData.niveau = latestLevelValues[bassin];
      }

      var newIndicateur = new Indicateur(newIndicateurData);

      newIndicateur.save()
        .then(() => console.log(`Data saved for ${type} :`, bassin))
        .catch(err => console.error(`Erreur lors de l'enregistrement des données ${type} pour`, bassin, ':', err));

    } catch (err) {
      console.error(`Erreur lors du traitement du message ${type} pour ${bassin} :`, err);
    }
  }
});

// S'abonner aux sujets désirés
var topics = [
  'bassin1/temperature',
  'bassin2/temperature',
  'bassin3/temperature',
  'bassin1/ph',
  'bassin2/ph',
  'bassin3/ph',
  'bassin1/niveau',
  'bassin2/niveau',
  'bassin3/niveau'
];

client.subscribe(topics, function (err) {
  if (err) {
    console.error('Erreur d\'abonnement :', err);
  }
});
