import express from 'express';
import passport from '../config/passport.js'; // Utilisez le fichier de configuration passport

const router = express.Router();


router.get('/google',
  passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: '/' }),
  (req, res) => {
    // Successful authentication, redirect home.
    res.redirect('/');
  });
  // Endpoint pour vérifier si l'utilisateur est authentifié avec succès
router.get('/check', passport.authenticate('bearer', { session: false }), (req, res) => {
  // Utilisateur authentifié avec succès via l'access token, renvoyer les informations de l'utilisateur
  res.status(200).send({ user: req.user });
});

export default router;



