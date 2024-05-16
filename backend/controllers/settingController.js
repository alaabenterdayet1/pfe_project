import { UserModel } from '../models/User.js';
// Nouvelle fonction pour récupérer l'username et le rôle de l'utilisateur après la connexion
export async function getUserDetails(req, res) {
    const userId = req.user.userId; // Récupérer l'ID de l'utilisateur à partir du token JWT

    try {
        // Rechercher l'utilisateur par son ID
        const user = await UserModel.findById(userId);

        if (!user) {
            return res.status(404).send({ error: "User not found" });
        }

        // Renvoyer l'username et le rôle de l'utilisateur
        return res.status(200).send({
            username: user.username,
            role: user.role
        });

    } catch (error) {
        return res.status(500).send({ error: error.message });
    }
}
