import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { UserModel } from '../models/User.js';
import dotenv from 'dotenv';
dotenv.config();

// Configurer la stratégie Google OAuth2.0
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: '/auth/google/callback'
},
async (accessToken, refreshToken, profile, done) => {
  try {
      // Vérifier si l'utilisateur existe déjà dans la base de données
      let user = await UserModel.findOne({ googleId: profile.id });
      
      if (!user) {
          // Si l'utilisateur n'existe pas, le créer
          user = new UserModel({
              googleId: profile.id,
              username: profile.displayName, // Vous pouvez choisir d'utiliser d'autres informations de profil
              // Vous pouvez également choisir de ne pas créer de mot de passe pour les comptes Google OAuth2.0
          });
          await user.save();
      }

      // Créer un jeton JWT pour l'utilisateur
      const token = jwt.sign({
          userId: user._id,
          username: user.username
      }, process.env.JWT_SECRET, { expiresIn: "24h" });

      // Renvoyer le token et les informations de l'utilisateur
      return done(null, { token, user });
  } catch (error) {
      return done(error);
  }
}));

// Sérialisation et désérialisation de l'utilisateur
passport.serializeUser((user, done) => {
  done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
  try {
    const user = await UserModel.findById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

export default passport;
