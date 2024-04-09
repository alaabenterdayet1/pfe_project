import 'dart:convert';
import 'package:http/http.dart' as http;

class IndicateurService {
  static const String baseUrl = 'http://10.0.2.2:8000/indicateurs'; // Mettez votre URL de base ici

  // Méthode pour obtenir les indicateurs de chaque bassin
  static Future<List<Map<String, dynamic>>> getLastIndicateursByBassin() async {
    final response = await http.get(Uri.parse('$baseUrl/lastIndicateursByBassin'));

    if (response.statusCode == 200) {
      final List<dynamic> data = jsonDecode(response.body);
      return data.cast<Map<String, dynamic>>();
    } else {
      throw Exception('Failed to load last indicators by bassin');
    }
  }

  // Méthode pour obtenir tous les indicateurs de chaque bassin
  static Future<List<Map<String, dynamic>>> getAllIndicateursByBassin() async {
    final response = await http.get(Uri.parse('$baseUrl/allIndicateursByBassin'));

    if (response.statusCode == 200) {
      final List<dynamic> data = jsonDecode(response.body);
      return data.cast<Map<String, dynamic>>();
    } else {
      throw Exception('Failed to load all indicators by bassin');
    }
  }

  // Méthode pour obtenir le dernier indicateur par nom de bassin
  static Future<Map<String, dynamic>> getLastIndicateurByBassinName(String bassinName) async {
    final response = await http.get(Uri.parse('$baseUrl/LastIndicateursByBassinName/$bassinName'));

    if (response.statusCode == 200) {
      return jsonDecode(response.body);
    } else {
      throw Exception('Failed to load last indicator by bassin name');
    }
  }

  // Méthode pour obtenir tous les indicateurs pour un bassin donné
  static Future<List<Map<String, dynamic>>> getAllIndicateursByBassinName(String bassinName) async {
    final response = await http.get(Uri.parse('$baseUrl/allIndicateursByBassinName/$bassinName'));

    if (response.statusCode == 200) {
      final List<dynamic> data = jsonDecode(response.body);
      return data.cast<Map<String, dynamic>>();
    } else {
      throw Exception('Failed to load all indicators by bassin name');
    }
  }
}
