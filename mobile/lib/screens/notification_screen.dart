
// Ce fichier contient le code pour envoyer une notification push à l'application mobile.
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

class PushNotificationSender extends StatefulWidget {
  @override
  _PushNotificationSenderState createState() => _PushNotificationSenderState();
}

class _PushNotificationSenderState extends State<PushNotificationSender> {
  Future<void> sendPushNotification() async {
    String url = 'http://10.0.2.2:8000/notifications/send';

    try {
      final response = await http.get(Uri.parse(url));

      if (response.statusCode == 200) {
        print('Notification envoyée avec succès');
      } else {
        print('Erreur lors de l\'envoi de la notification - ${response.statusCode}');
      }
    } catch (error) {
      print('Erreur lors de l\'envoi de la notification : $error');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Envoyer une Notification Push'),
      ),
      body: Center(
        child: ElevatedButton(
          onPressed: sendPushNotification,
          child: Text('Envoyer Notification Push'),
        ),
      ),
    );
  }
}

void main() {
  runApp(MaterialApp(
    home: PushNotificationSender(),
  ));
}
