import 'package:flutter/cupertino.dart';
import 'package:flutter/material.dart';
import 'package:mobile/services/auth_service.dart';
import 'package:mobile/widgets/reset_password_widget/reset_password_widgets.dart';
import 'package:mobile/widgets/reset_password_widget/reset_password_button_widgets.dart';

class PasswordResetScreen extends StatelessWidget {
  final TextEditingController _emailController = TextEditingController();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.grey[300],
      body: SafeArea(
        child: Center(
          child: SingleChildScrollView(
            child: Padding(
              padding: const EdgeInsets.all(20.0),
              child: Form(
                autovalidateMode: AutovalidateMode.always,
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    const Icon(
                      Icons.mail,
                      size: 100,
                    ),
                    const SizedBox(height: 25),
                    Text(
                      'Veuillez saisir votre adresse e-mail pour réinitialiser votre mot de passe.',
                      style: TextStyle(
                        color: Colors.grey[700],
                        fontSize: 22,
                      ),
                    ),
                    const SizedBox(height: 25),
                    MyTextField(
                      controller: _emailController,
                      hintText: 'Email',
                      obscureText: false,
                      validator: (value) {
                        if (value == null || value.isEmpty) {
                          return 'Veuillez entrer votre adresse email';
                        }
                        return null;
                      },
                    ),
                    const SizedBox(height: 20),
                    MyButton(
                      onTap: () async {
                        String email = _emailController.text;
                        try {
                          await AuthService.sendCode(email);
                          showDialog(
                            context: context,
                            builder: (BuildContext context) {
                              return AlertDialog(
                                backgroundColor: Colors.grey[300],
                                shape: RoundedRectangleBorder(
                                  borderRadius: BorderRadius.circular(10),
                                ),
                                title: Text(
                                  'Succès',
                                  style: TextStyle(
                                    color: Colors.grey[700],
                                  ),
                                ),
                                content: Text(
                                  'Email envoyé avec succès.',
                                  style: TextStyle(
                                    color: Colors.grey[700],
                                  ),
                                ),
                                actions: <Widget>[
                                  TextButton(
                                    child: const Text(
                                      'OK',
                                      style: TextStyle(
                                        color: Colors.blue,
                                      ),
                                    ),
                                    onPressed: () {
                                      Navigator.of(context).pop();
                                    },
                                  ),
                                ],
                              );
                            },
                          );
                        } catch (error) {
                          showDialog(
                            context: context,
                            builder: (BuildContext context) {
                              return AlertDialog(
                                backgroundColor: Colors.grey[300],
                                shape: RoundedRectangleBorder(
                                  borderRadius: BorderRadius.circular(10),
                                ),
                                title: Text(
                                  'Erreur',
                                  style: TextStyle(
                                    color: Colors.grey[700],
                                  ),
                                ),
                                content: Text(
                                  'Erreur: $error',
                                  style: TextStyle(
                                    color: Colors.grey[700],
                                  ),
                                ),
                                actions: <Widget>[
                                  TextButton(
                                    child: const Text(
                                      'OK',
                                      style: TextStyle(
                                        color: Colors.blue,
                                      ),
                                    ),
                                    onPressed: () {
                                      Navigator.of(context).pop();
                                    },
                                  ),
                                ],
                              );
                            },
                          );
                        }
                      },
                      label: 'Envoyer le code',
                    ),
                    const SizedBox(height: 20),
                    IconButton(
                      icon: Icon(Icons.arrow_back_ios_sharp, color: Colors.grey[700]),
                      onPressed: () {
                        Navigator.pop(context);
                      },
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
