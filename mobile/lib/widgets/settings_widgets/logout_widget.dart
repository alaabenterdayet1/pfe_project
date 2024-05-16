import 'package:flutter/material.dart';

class LogoutWidget extends StatelessWidget {
  const LogoutWidget({required Key key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return IconButton(
      icon: Icon(Icons.logout),
      onPressed: () {
        showDialog(
          context: context,
          builder: (BuildContext context) {
            return AlertDialog(
              title: Text("Confirmation"),
              content: Text("Voulez-vous vraiment vous déconnecter ?"),
              actions: [
                TextButton(
                  onPressed: () {
                    Navigator.of(context).pop(); // Ferme la boîte de dialogue
                  },
                  child: Text("Annuler"),
                ),
                TextButton(
                  onPressed: () {
                    // Ajoutez ici le code pour la déconnexion
                    // Par exemple, effacer les informations d'identification et rediriger vers la page de connexion
                    Navigator.of(context).pop(); // Ferme la boîte de dialogue
                    Navigator.pushReplacementNamed(context, '/login'); // Redirige vers la page de connexion
                  },
                  child: const Text("Confirmer"),
                ),
              ],
            );
          },
        );
      },
    );
  }
}
