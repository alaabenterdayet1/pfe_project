import mongoose from 'mongoose';

const bassinSchema = new mongoose.Schema({
  
  name: {
    type: String,
    required: [true, "Bassin name is required"],
    trim: true,
    unique: [true, "Name is already taken"]
  },
  status: {
    type: String,
    enum: ["active", "inactive"],
    default: "active",
    
  },
  indicateurs: [
    { type: mongoose.Schema.Types.ObjectId, ref: 'Indicateur' }
  ]
}, { timestamps: true });

const BassinModel = mongoose.model("Bassin", bassinSchema);

export { BassinModel };

