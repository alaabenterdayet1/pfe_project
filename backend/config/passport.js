import { UserModel } from '../models/User.js';
import dotenv from 'dotenv';
dotenv.config();
import { OAuth2Client } from 'google-auth-library';

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// Fonction pour authentifier et mettre à jour googleId
async function authenticateWithGoogle(token) {
  try {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID, // Spécifiez l'ID client de votre application
    });
    const payload = ticket.getPayload();
    const googleId = payload['sub']; // L'ID Google unique de l'utilisateur

    if (!googleId) {
      throw new Error('Google ID not found in token payload');
    }

    // Recherchez l'utilisateur dans la base de données par son ID Google
    let user = await UserModel.findOne({ googleId });

    if (!user) {
      // Si l'utilisateur n'existe pas, vous pouvez créer un nouveau compte pour lui
      user = await UserModel.create({ googleId });
    }

    // Vous pouvez retourner l'utilisateur ou un jeton JWT ou autre chose selon vos besoins
    return user;
  } catch (error) {
    // Gérer les erreurs d'authentification
    console.error('Error during authentication:', error.message);
    throw new Error(`Authentication failed: ${error.message}`);
  }
}

export { authenticateWithGoogle };
