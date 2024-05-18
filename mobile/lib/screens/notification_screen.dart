import 'dart:async';
import 'package:flutter/material.dart';
import '../services/notif_services.dart';
import 'navbar_screen.dart';

class NotificationScreen extends StatefulWidget {
  @override
  _NotificationScreenState createState() => _NotificationScreenState();
}

class _NotificationScreenState extends State<NotificationScreen> {
  final NotificationService _notificationService = NotificationService();
  late Future<List<Alerte>> _alertesFuture;
  bool _showAttentionMessage = false;

  @override
  void initState() {
    super.initState();
    _alertesFuture = _notificationService.fetchAlertes();
    // Afficher le message "Il faut faire attention" après un délai
    showAttentionMessage();
  }

  void showAttentionMessage() {
    setState(() {
      _showAttentionMessage = true;
    });
    Timer(Duration(seconds: 3), () {
      setState(() {
        _showAttentionMessage = false;
      });
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Alertes '),
        backgroundColor: Colors.white38, // Opacité de 70%
      ),
      body: FutureBuilder<List<Alerte>>(
        future: _alertesFuture,
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return Center(
              child: CircularProgressIndicator(),
            );
          } else if (snapshot.hasError) {
            return Center(
              child: Text('Erreur: ${snapshot.error}'),
            );
          } else if (snapshot.hasData) {
            // Trier les alertes en fonction du nom du bassin
            snapshot.data!.sort((a, b) => a.bassin.compareTo(b.bassin));
            return ListView.builder(
              itemCount: snapshot.data!.length,
              itemBuilder: (context, index) {
                final alerte = snapshot.data![index];
                bool showAlertIcon =
                    alerte.messages.first !=
                        'Pas de vidange nécessaire: 0 issues détectées';
                return Card(
                  color: Colors.white.withOpacity(0.7),
                  child: ListTile(
                    title: Container(
                      padding: const EdgeInsets.all(8.0),
                      decoration: BoxDecoration(
                        color: Colors.white,
                        borderRadius: BorderRadius.circular(8.0),
                      ),
                      child: Row(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          if (showAlertIcon)
                            const Icon(
                              Icons.warning,
                              color: Colors.red,
                            ),
                          if (showAlertIcon) SizedBox(width: 8.0),
                          Text(
                            alerte.bassin,
                            style: TextStyle(fontWeight: FontWeight.bold),
                          ),
                        ],
                      ),
                    ),
                    subtitle: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: alerte.messages.map((message) {
                        return Padding(
                          padding: EdgeInsets.symmetric(vertical: 8.0),
                          child: Row(
                            children: [
                              Text(
                                message,
                                style: TextStyle(color: Colors.black),
                              ),
                              if (message == 'Nb : Il faut ouvrir le chauffage')
                                const SizedBox(width: 8.0),
                              if (message == 'Nb : Il faut ouvrir le chauffage')
                                const Icon(
                                  Icons.settings,
                                  color: Colors.blue,
                                ),
                            ],
                          ),
                        );
                      }).toList(),
                    ),
                  ),
                );
              },
            );
          } else {
            return Center(
              child: Text('Aucune donnée à afficher'),
            );
          }
        },
      ),
      bottomNavigationBar: NavbarScreen(),
      floatingActionButton: _showAttentionMessage
          ? AnimatedContainer(
        duration: Duration(seconds: 1),
        curve: Curves.easeInOut,
        margin: EdgeInsets.only(top: 70.0),
        padding: EdgeInsets.all(8.0),
        decoration: BoxDecoration(
          color: Colors.red.withOpacity(0.7), // Rouge transparent
          borderRadius: BorderRadius.circular(8.0),
        ),
        child: const Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(
              Icons.warning,
              color: Colors.yellow,
            ),
            SizedBox(width: 8.0),
            Text(
              'Attention : Il y a plusieurs problèmes',
              style: TextStyle(
                color: Colors.white,
                fontSize: 16.0,
              ),
            ),
          ],
        ),
      )

          : const SizedBox(),
      floatingActionButtonLocation:FloatingActionButtonLocation.centerTop,
    );
  }
}
