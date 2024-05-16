var mqtt = require('mqtt');
var mongoose = require('mongoose');

// Specify the database name
const dbName = 'pfe_project';

// Connect to MongoDB Atlas (error handling included)
mongoose.connect(`mongodb+srv://redchiken56:a23861463@cluster0.zi2wv1r.mongodb.net/${dbName}`, {
 // useNewUrlParser: true,
 // useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('Error connecting to MongoDB:', err));

// Define the data schema with level property
var indicateurSchema = new mongoose.Schema({
  temperature: Number,
  pH: Number,
  nitrate: Number,
  nitrite: Number,
  salt: Number,
  level: String, // Added level property
  createdAt: { type: Date, default: () => Date.now() + 3600000 }, // Adding 1 hour (in milliseconds) to current time
  bassin: { type: String, default: "6611568f6b2565b1b92142ca" }
});

var Temperature = mongoose.model('Indicateur', indicateurSchema);

var options = {
  host: '1389f1231a0544a58bf53b82c94e664d.s1.eu.hivemq.cloud',
  port: 8883,
  protocol: 'mqtts',
  username: 'Ali nouh',
  password: 'Aliali12345',
};

// Initialize the MQTT client
var client = mqtt.connect(options);

// Variable to store the latest level value
var latestLevelValue = "";

// Setup the callbacks
client.on('connect', function () {
  console.log('Connected to MQTT Broker');
});

client.on('error', function (error) {
  console.error('MQTT Error:', error);
});

client.on('message', function (topic, message) {
  console.log('Received message:', topic, message.toString());

  if (topic === 'device/temp') {
    // Parse temperature value (handle potential errors)
    try {
      var tempValue = parseFloat(message.toString());
      if (isNaN(tempValue)) {
        throw new Error('Invalid temperature value');
      }
    } catch (err) {
      console.error('Error parsing temperature:', err);
      return; // Skip processing if parsing fails
    }

    // Generate random values for other properties (maintain appropriate ranges)
    var pHValue = generateRandomValue(6.5, 8.5);
    var nitrateValue = generateRandomValue(5, 15);
    var nitriteValue = generateRandomValue(0, 1);
    var saltValue = generateRandomValue(10, 20);

    // Create a new document with the extracted data
    var newTemperature = new Temperature({
      temperature: tempValue,
      pH: pHValue,
      nitrate: nitrateValue,
      nitrite: nitriteValue,
      salt: saltValue,
      level: latestLevelValue // Assign the latest level value
    });

    // Save the document to the database
    newTemperature.save()
      .then(() => console.log('Temperature data saved'))
      .catch(err => console.error('Error saving temperature data:', err));
  }
  else if (topic === 'device/level') {
    // Store the latest level value
    latestLevelValue = message.toString();
  }
});

// Subscribe to the desired topics
client.subscribe('device/temp', function (err) {
  if (err) {
    console.error('Error subscribing:', err);
  }
});

client.subscribe('device/level', function (err) {
  if (err) {
    console.error('Error subscribing to device/level:', err);
  }
});

// Helper function to generate random values within a specified range
function generateRandomValue(min, max) {
  return parseFloat((Math.random() * (max - min) + min).toFixed(1));
}
