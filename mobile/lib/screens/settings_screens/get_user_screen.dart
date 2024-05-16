import 'package:flutter/material.dart';
import 'package:mobile/models/user.dart';
import 'package:mobile/services/auth_service.dart';

class GetUserDetailScreen extends StatefulWidget {
  @override
  _GetUserDetailScreenState createState() => _GetUserDetailScreenState();
}

class _GetUserDetailScreenState extends State<GetUserDetailScreen> {
  User? _user; // Utilisateur récupéré depuis l'API
  bool _isLoading = false; // Indicateur de chargement

  @override
  void initState() {
    super.initState();
    _getUserDetails(); // Appeler la fonction pour récupérer les détails de l'utilisateur
  }

  Future<void> _getUserDetails() async {
    setState(() {
      _isLoading = true; // Définir l'indicateur de chargement sur true pendant la requête
    });
    try {
      final user = await AuthService.getUserDetails(); // Appeler la fonction de service d'authentification
      setState(() {
        _user = user; // Mettre à jour l'utilisateur récupéré
        _isLoading = false; // Définir l'indicateur de chargement sur false après la requête
      });
    } catch (error) {
      // Gérer les erreurs ici, comme afficher un message à l'utilisateur
      setState(() {
        _isLoading = false; // Définir l'indicateur de chargement sur false en cas d'erreur
      });
      print('An error occurred: $error');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('User Details'),
      ),
      body: _isLoading
          ? Center(
        child: CircularProgressIndicator(), // Afficher un indicateur de chargement pendant la requête
      )
          : _user != null
          ? _buildUserDetails() // Afficher les détails de l'utilisateur
          : Center(
        child: Text('User details not found'), // Afficher un message si les détails de l'utilisateur ne sont pas trouvés
      ),
    );
  }

  Widget _buildUserDetails() {
    return Padding(
      padding: const EdgeInsets.all(16.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('Username: ${_user!.username}'),
          Text('Role: ${_user!.role}'),
          // Afficher d'autres détails de l'utilisateur ici si nécessaire
        ],
      ),
    );
  }
}
