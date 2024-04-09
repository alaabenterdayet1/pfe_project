import 'package:google_sign_in/google_sign_in.dart';
import 'package:http/http.dart' as http;


final GoogleSignIn googleSignIn = GoogleSignIn();

Future<void> signInWithGoogle() async {
  try {
    final GoogleSignInAccount? googleSignInAccount = await googleSignIn.signIn();

    if (googleSignInAccount != null) {
      final GoogleSignInAuthentication googleSignInAuthentication = await googleSignInAccount.authentication;

      final response = await http.get(
        Uri.parse('http://10.0.2.2:8000/authgoogle/check'), // Endpoint pour vérifier l'authentification avec succès
        headers: {
          'Authorization': 'Bearer ${googleSignInAuthentication.idToken}', // Utiliser l'access token comme jeton d'authentification
        },
      );

      if (response.statusCode == 200) {
        // L'authentification a réussi, vous pouvez naviguer vers votre écran principal
        print('Login successful!');
      } else {
        // L'authentification a échoué
        print('Login failed');
      }
    }
  } catch (error) {
    print(error);
  }
}
