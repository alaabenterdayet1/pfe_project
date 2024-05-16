import 'package:flutter/material.dart';

class ConfirmationDialog {
  static void showLogoutDialog(BuildContext context, Function logoutCallback) {
    showDialog(
      context: context,
      builder: (BuildContext context) {
        return AlertDialog(
          backgroundColor: Colors.white, // Modification de la couleur de fond en blanc
          title: Text("Confirmation"),
          content: Text("Êtes-vous sûr de vouloir vous déconnecter ?"),
          actions: <Widget>[
            TextButton(
              child: Text("Annuler"),
              onPressed: () {
                Navigator.of(context).pop();
              },
            ),
            TextButton(
              child: Text("Confirmer"),
              onPressed: () {
                Navigator.of(context).pop();
                logoutCallback();
              },
            ),
          ],
        );
      },
    );
  }
}
