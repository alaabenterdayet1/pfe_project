// ignore_for_file: unused_field

import 'package:flutter/material.dart';
import 'package:ionicons/ionicons.dart';
import 'package:mobile/models/user.dart';
import 'package:mobile/screens/navbar_screen.dart';
import 'package:mobile/screens/settings_screens/update_user_password.dart';
import 'package:mobile/widgets/settings_widgets/setting_item.dart';

import '../../services/auth_service.dart';
import '../auth_screens/users_screen.dart';
import 'all_bassin_screen.dart';

class AccountScreen1 extends StatefulWidget {
  const AccountScreen1({super.key});

  @override
  State<AccountScreen1> createState() => _AccountScreenState();
}

class _AccountScreenState extends State<AccountScreen1> {
  bool isDarkMode = false;
  User? user; // Utilisateur récupéré depuis l'API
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
        this.user = user; // Mettre à jour l'utilisateur récupéré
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
        leading: IconButton(
          onPressed: () {
            Navigator.pop(context);
          },
          icon: const Icon(Ionicons.chevron_back_outline),
        ),
        leadingWidth: 80,
      ),
      body: SingleChildScrollView(
        child: Padding(
          padding: const EdgeInsets.all(30),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const SizedBox(height: 40),
              const Text(
                "Settings",
                style: TextStyle(
                  fontSize: 24,
                  fontWeight: FontWeight.w500,
                ),
              ),
              const SizedBox(height: 20),
              SettingItem(
                title: "Change password",
                icon: Ionicons.key,
                bgColor: Colors.red.shade100,
                iconColor: Colors.red,
                onTap: () {
                  Navigator.push(
                    context,
                    MaterialPageRoute(builder: (context) => UpdateUserScreen(user: user!)),
                  );
                },
              ),
              const SizedBox(height: 40),
              if (user != null && user!.role == 'admin') // Ajout de la condition
                SettingItem(
                  title: "Edit Users",
                  icon: Ionicons.person_add,
                  bgColor: Colors.orange.shade100,
                  iconColor: Colors.deepOrangeAccent,
                  onTap: () {
                    Navigator.push(
                      context,
                      MaterialPageRoute(builder: (context) => UsersScreen()),
                    );
                  },
                ),
              const SizedBox(height: 40),
              if (user != null && user!.role == 'admin') // Ajout de la condition
                SettingItem(
                  title: "Edit Pools",
                  icon: Ionicons.water_sharp,
                  bgColor: Colors.blue.shade100,
                  iconColor: Colors.blue,
                  onTap: () {
                    Navigator.push(
                      context,
                      MaterialPageRoute(builder: (context) => AllBassinsScreen ()),
                    );
                  },
                ),
            ],
          ),
        ),
      ),
      bottomNavigationBar: NavbarScreen(),
    );
  }
}
