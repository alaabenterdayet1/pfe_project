import 'package:flutter/material.dart';

class ErrorIndicateurScreen extends StatelessWidget {
  const ErrorIndicateurScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return const Scaffold(
      body: Center(
        child: Text(
          "Oops ce bassin n'a pas d'indicateurs",
          style: TextStyle(
            fontSize: 18,
            fontWeight: FontWeight.bold,
          ),
        ),
      ),
    );
  }
}
