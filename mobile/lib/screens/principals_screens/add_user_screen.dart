import 'package:flutter/material.dart';
import '../../models/user.dart';
import '../../services/api_service.dart';

class AddUserScreen extends StatefulWidget {
  final User? user;

  const AddUserScreen({Key? key, this.user}) : super(key: key);

  @override
  _AddUserScreenState createState() => _AddUserScreenState();
}

class _AddUserScreenState extends State<AddUserScreen> {
  late TextEditingController _usernameController;
  late TextEditingController _emailController;
  late TextEditingController _passwordController;
  String? _selectedRole;

  @override
  void initState() {
    super.initState();
    _usernameController = TextEditingController(text: widget.user?.username ?? '');
    _emailController = TextEditingController(text: widget.user?.email ?? '');
    _passwordController = TextEditingController();
    _selectedRole = widget.user?.role ?? 'user';  // Default to 'user' if no role is provided
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.grey[300],
      appBar: AppBar(
        title: Text(widget.user == null ? 'Ajouter un utilisateur' : 'Modifier un utilisateur'),
        backgroundColor: Colors.grey[300],
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            _buildTextField(_usernameController, 'Nom d\'utilisateur *', Icons.person_outline),
            _buildTextField(_emailController, 'Email *', Icons.email),
            _buildRoleDropdown(),
            _buildPasswordField(),
            SizedBox(height: 20),
            ElevatedButton(
              onPressed: _submitUser,
              style: ElevatedButton.styleFrom(
                backgroundColor: Colors.black,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(10.0),
                ),
                padding: EdgeInsets.symmetric(vertical: 12),
              ),
              child: Text(
                widget.user == null ? 'Ajouter' : 'Enregistrer les modifications',
                style: TextStyle(color: Colors.white),
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildTextField(TextEditingController controller, String label, IconData icon) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 16.0),
      child: TextField(
        controller: controller,
        decoration: InputDecoration(
          labelText: label,
          hintText: label,
          filled: true,
          fillColor: Colors.white,
          border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(10.0),
          ),
          prefixIcon: Icon(icon),
        ),
      ),
    );
  }

  Widget _buildRoleDropdown() {
    return Padding(
      padding: const EdgeInsets.only(bottom: 16.0),
      child: InputDecorator(
        decoration: InputDecoration(
          labelText: 'Rôle *',
          filled: true,
          fillColor: Colors.white,
          border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(10.0),
          ),
          prefixIcon: Icon(Icons.work_outline),
        ),
        child: DropdownButtonHideUnderline(
          child: DropdownButton<String>(
            value: _selectedRole,
            isExpanded: true,
            items: <String>['admin', 'user'].map((String value) {
              return DropdownMenuItem<String>(
                value: value,
                child: Text(value),
              );
            }).toList(),
            onChanged: (String? newValue) {
              setState(() {
                _selectedRole = newValue!;
              });
            },
          ),
        ),
      ),
    );
  }

  Widget _buildPasswordField() {
    return Padding(
      padding: const EdgeInsets.only(bottom: 16.0),
      child: TextField(
        controller: _passwordController,
        obscureText: true,
        decoration: InputDecoration(
          labelText: 'Mot de passe *',
          hintText: 'Entrez votre mot de passe',
          filled: true,
          fillColor: Colors.white,
          border: OutlineInputBorder(
            borderRadius: BorderRadius.circular(10.0),
          ),
          prefixIcon: Icon(Icons.lock_outline),
        ),
      ),
    );
  }

  Future<void> _submitUser() async {
    try {
      if (_usernameController.text.trim().isEmpty ||
          _emailController.text.trim().isEmpty ||
          _selectedRole == null ||
          _passwordController.text.trim().isEmpty) {
        showDialog(
          context: context,
          builder: (context) => AlertDialog(
            title: Text('Champs obligatoires'),
            content: Text('Veuillez remplir tous les champs obligatoires.'),
            actions: [
              TextButton(
                onPressed: () => Navigator.pop(context),
                child: Text('OK'),
              ),
            ],
          ),
        );
        return;
      }

      final newUser = User(
        id: widget.user?.id ?? '',
        username: _usernameController.text.trim(),
        email: _emailController.text.trim(),
        role: _selectedRole!,
        password: _passwordController.text.trim(),
        profile: _usernameController.text.trim(),
        active: true,
        createdAt: DateTime.now(),
        updatedAt: DateTime.now(),
      );

      if (widget.user == null) {
        await ApiService.createUser(newUser);
      } else {
        await ApiService.updateUser(newUser);
      }

      Navigator.pop(context, true);
    } catch (e) {
      print('Error saving user: $e');
      showDialog(
        context: context,
        builder: (context) => AlertDialog(
          title: Text('Erreur'),
          content: Text('Échec de l\'enregistrement de l\'utilisateur'),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(context),
              child: Text('OK'),
            ),
          ],
        ),
      );
    }
  }
}
