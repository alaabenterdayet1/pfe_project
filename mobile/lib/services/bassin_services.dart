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
  Future<Map<String, dynamic>> addBassin(Map<String, dynamic> bassinData) async {
    final url = Uri.parse('$baseUrl/addBassin');
    final response = await http.post(
      url,
      headers: {
        'Content-Type': 'application/json',
      },
      body: jsonEncode(bassinData),
    );

    if (response.statusCode == 200) {
      return jsonDecode(response.body);
    } else {
      throw Exception('Failed to add bassin: ${response.body}');
    }
  }

  // Méthode pour récupérer tous les bassins
  Future<List<dynamic>> getAllBassins() async {
    final url = Uri.parse('$baseUrl/getAllBassins');
    final response = await http.get(url);

    if (response.statusCode == 200) {
      return jsonDecode(response.body);
    } else {
      throw Exception('Failed to load bassins: ${response.body}');
    }
  }

  // Méthode pour mettre à jour un bassin spécifique par son ID
  Future<Map<String, dynamic>> updateBassin(String id, Map<String, dynamic> bassinData) async {
    final url = Uri.parse('$baseUrl/updateBassin/$id');
    final response = await http.put(
      url,
      headers: {
        'Content-Type': 'application/json',
      },
      body: jsonEncode(bassinData),
    );

    if (response.statusCode == 200) {
      return jsonDecode(response.body);
    } else {
      throw Exception('Failed to update bassin: ${response.body}');
    }
  }

  // Méthode pour supprimer un bassin spécifique par son ID
  Future<Map<String, dynamic>> deleteBassin(String id, String name) async {
    final url = Uri.parse('$baseUrl/deleteBassin/$id');
    final response = await http.delete(
      url,
      headers: {
        'Content-Type': 'application/json',
      },
      body: jsonEncode({'name': name}),
    );

    if (response.statusCode == 200) {
      return jsonDecode(response.body);
    } else {
      throw Exception('Failed to delete bassin: ${response.body}');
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
