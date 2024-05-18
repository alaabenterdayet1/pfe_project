import 'dart:convert';
import 'package:http/http.dart' as http;

class NotificationService {
  final String baseUrl = 'http://10.0.2.2:8000'; // Remplacez localhost:8000 par l'URL de votre API

  Future<List<Alerte>> fetchAlertes() async {
    try {
      final response = await http.get(Uri.parse('$baseUrl/notifications/afficheAlerte'));

      if (response.statusCode == 200) {
        final List<dynamic> data = json.decode(response.body);
        return data.map((json) => Alerte.fromJson(json)).toList();
      } else {
        throw Exception('Échec de chargement des alertes');
      }
    } catch (error) {
      throw Exception('Erreur de connexion : $error');
    }
  }
}

class Alerte {
  final String bassin;
  final List<String> messages;

  Alerte({required this.bassin, required this.messages});

  factory Alerte.fromJson(Map<String, dynamic> json) {
    return Alerte(
      bassin: json['bassin'],
      messages: List<String>.from(json['messages']),
    );
  }
}