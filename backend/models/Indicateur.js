import mongoose from 'mongoose';
import { sendEmail } from '../emailService.js';

const indicateurSchema = new mongoose.Schema({
  temperature: {
    type: Number,
    required: [true, "Temperature is required"]
  },
  pH: {
    type: Number,
    required: [true, "pH is required"]
  },
  nitrate: {
    type: Number,
    required: [true, "Nitrate is required"]
  },
  nitrite: {
    type: Number,
    required: [true, "Nitrite is required"]
  },
  salt: {
    type: Number,
    required: [true, "Salt is required"]
  },
  level: {
    type: String,
    required: [true, "Level is required"]
  },
  bassin: { type: mongoose.Schema.Types.ObjectId, ref: 'Bassin' }
}, { timestamps: true });

indicateurSchema.post('save', function (doc) {
  const emailText = `
    A new document has been added:
    Temperature: ${doc.temperature}
    pH: ${doc.pH}
    Nitrate: ${doc.nitrate}
    Nitrite: ${doc.nitrite}
    Salt: ${doc.salt}
    Level: ${doc.level}
    Bassin: ${doc.bassin}
    CreatedAt: ${doc.createdAt}
  `;
  sendEmail('ihebferjani0100@gmail.com', 'New Indicator Document Added', emailText);
});

const IndicateurModel = mongoose.model("Indicateur", indicateurSchema);

export { IndicateurModel };
