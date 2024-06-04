import 'dart:convert';
import 'package:http/http.dart' as http;
import 'package:shared_preferences/shared_preferences.dart';
import '../models/user.dart';

class AuthService {
  static const baseUrl = 'http://10.0.2.2:8000/auth/';

  static Future<User?> getUser(String username) async {
    try {
      final response = await http.get(Uri.parse(baseUrl + 'getUser/' + username));

      if (response.statusCode == 200) {
        return User.fromJson(jsonDecode(response.body));
      } else {
        return null;
      }
    } catch (error) {
      return null;
    }
  }

  static Future<bool> registerUser(Map<String, dynamic> userData) async {
    try {
      final response = await http.post(
        Uri.parse(baseUrl + 'register'),
        body: jsonEncode(userData),
        headers: {'Content-Type': 'application/json'},
      );

      if (response.statusCode == 201) {
        return true;
      } else {
        final errorMessage = jsonDecode(response.body)['error'];
        throw Exception(errorMessage);
      }
    } catch (error) {
      throw Exception('An error occurred during registration: $error');
    }
  }


  static Future<bool> loginUser(Map<String, dynamic> credentials) async {
    try {
      final response = await http.post(
        Uri.parse(baseUrl + 'login'),
        body: jsonEncode(credentials),
        headers: {'Content-Type': 'application/json'},
      );

      if (response.statusCode == 200) {
        final responseData = jsonDecode(response.body);
        final String? token = responseData['token'];
        final String? userId = responseData['userId'];

        if (token != null && userId != null) {
          SharedPreferences prefs = await SharedPreferences.getInstance();
          prefs.setString('token', token);
          prefs.setString('userId', userId);

          return true; // Connexion réussie
        } else {
          throw Exception('Token or userId is null'); // Gérer les erreurs de connexion
        }
      } else {
        final errorMessage = jsonDecode(response.body)['error'];
        throw Exception(errorMessage);
      }
    } catch (error) {
      throw Exception('An error: $error'); // Gérer les erreurs de connexion
    }
  }


  static Future<void> updateUser(String oldPassword, String newPassword, String rePassword) async {
    try {
      // Récupérer le token et userId depuis le stockage local
      SharedPreferences prefs = await SharedPreferences.getInstance();
      final String? token = prefs.getString('token');
      final String? userId = prefs.getString('userId');

      if (token != null && userId != null) {
        final response = await http.put(
          Uri.parse('$baseUrl/updateUser?id=$userId'),
          headers: <String, String>{
            'Content-Type': 'application/json',
            'Authorization': 'Bearer $token', // Envoyer le token dans les en-têtes
          },
          body: jsonEncode(<String, String>{
            'oldPassword': oldPassword,
            'newPassword': newPassword,
            'rePassword': rePassword,
          }),
        );

        if (response.statusCode != 200) {
          final errorMessage = jsonDecode(response.body)['error'];
          throw Exception(errorMessage);
        }
      } else {
        throw Exception('Le token ou l\'identifiant utilisateur est nul'); // Gérer les erreurs de connexion
      }
    } catch (error) {
      throw Exception('error: $error');
    }
  }

  // Fonction pour récupérer les détails de l'utilisateur
  static Future<User?> getUserDetails() async {
    try {
      // Récupérer le token depuis le stockage local
      SharedPreferences prefs = await SharedPreferences.getInstance();
      final String? token = prefs.getString('token');

      if (token != null) {
        final response = await http.get(
          Uri.parse('$baseUrl/getUserDetails'),
          headers: {'Authorization': 'Bearer $token'},
        );

        if (response.statusCode == 200) {
          return User.fromJson(jsonDecode(response.body));
        } else {
          return null;
        }
      } else {
        throw Exception('Token is null'); // Gérer les erreurs de connexion
      }
    } catch (error) {
      throw Exception('An error occurred: $error');
    }
  }

  // Autres fonctions ici...
  static Future<void> sendCode(String email) async {
    try {
      final response = await http.post(
        Uri.parse(baseUrl + 'sendCode'),
        headers: {'Content-Type': 'application/json'},
        body: jsonEncode({'email': email}),
      );

      if (response.statusCode == 200) {
        print('Email sent successfully.');
      } else {
        final errorMessage = jsonDecode(response.body)['error'];
        throw Exception(errorMessage);
      }
    } catch (error) {
      throw Exception('An error occurred while sending the code: $error');
    }
  }

}




