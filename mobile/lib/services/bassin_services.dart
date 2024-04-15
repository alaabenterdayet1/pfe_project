import 'dart:convert';
import 'package:http/http.dart' as http;

class BassinService {
  final String baseUrl = 'http://10.0.2.2:8000/bassins';

  // Méthode pour récupérer tous les noms de bassins
  Future<List<String>> getAllBassinsNames() async {
    try {
      final response = await http.get(Uri.parse('$baseUrl/allBassinsNames'));
      if (response.statusCode == 200) {
        List<dynamic> data = json.decode(response.body);
        return data.cast<String>();
      } else {
        throw Exception('Failed to load bassins names');
      }
    } catch (e) {
      throw Exception('Failed to load bassins names: $e');
    }
  }

  // Méthode pour ajouter un nouveau bassin
  Future<String> addBassin(String name) async {
    try {
      final response = await http.post(
        Uri.parse('$baseUrl/addBassin'),
        headers: <String, String>{
          'Content-Type': 'application/json; charset=UTF-8',
        },
        body: jsonEncode(<String, String>{
          'name': name,
        }),
      );
      if (response.statusCode == 200) {
        return 'Bassin ajouté avec succès';
      } else {
        throw Exception('Failed to add bassin');
      }
    } catch (e) {
      throw Exception('Failed to add bassin: $e');
    }
  }

  // Méthode pour basculer le statut d'un bassin
  Future<String> toggleBassinStatus(String bassinId) async {
    try {
      final response = await http.put(
        Uri.parse('$baseUrl/toggleBassinStatus/$bassinId'),
      );
      if (response.statusCode == 200) {
        return 'Statut du bassin mis à jour avec succès';
      } else {
        throw Exception('Failed to toggle bassin status');
      }
    } catch (e) {
      throw Exception('Failed to toggle bassin status: $e');
    }
  }
}
