import 'package:flutter/material.dart';
import 'package:mobile/screens/dropdown_list_screen.dart';
import 'package:mobile/screens/indicateur_screen.dart';
import 'package:mobile/screens/navbar_screen.dart';
import 'package:mobile/services/indicateur_service.dart';
import 'package:google_fonts/google_fonts.dart';

class IndicateurScreen extends StatefulWidget {
  @override
  _IndicateurScreenState createState() => _IndicateurScreenState();
}

class _IndicateurScreenState extends State<IndicateurScreen> {
  List<Map<String, dynamic>> indicateurs = [];

  @override
  void initState() {
    super.initState();
    fetchIndicateurs('bassin1'); // Définir le bassin 1 comme page par défaut
  }

  Future<void> fetchIndicateurs(String bassinName) async {
    try {
      final indicateurData = await IndicateurService.getLastIndicateurByBassinName(bassinName);
      setState(() {
        indicateurs.clear(); // Effacer les indicateurs précédents
        indicateurs.add(indicateurData);
      });
    } catch (e) {
      print('Error: $e');
    }
  }

  @override
  Widget build(BuildContext context) {
    double baseWidth = 390;
    double fem = MediaQuery.of(context).size.width / baseWidth * 0.97;

    return Scaffold(
      appBar: AppBar(
        title: Text(
          'Dashboard',
          style: GoogleFonts.getFont(
            'Public Sans',
            fontSize: 25 * fem,
            fontWeight: FontWeight.w700,
            height: 1.25 * fem,
            letterSpacing: -0.27 * fem,
            color: Color(0xff0c171c),
          ),
        ),
        actions: [
          DropdownButtonExample(
            onBassinSelected: (bassinName) {
              fetchIndicateurs(bassinName); // Appel de la fonction pour charger les indicateurs du bassin sélectionné
            },
          ),
        ],
      ),
      body: indicateurs.isEmpty
          ? Center(
        child: CircularProgressIndicator(),
      )
          : ListView.builder(
        itemCount: indicateurs.length,
        itemBuilder: (BuildContext context, index) {
          final bassinName = indicateurs[index]['bassin'];
          final indicators = indicateurs[index]['indicateurs'] as Map<String, dynamic>;
          final createdAt = indicators['createdAt'];
          final updatedAt = indicators['updatedAt'];
          final temperature = indicators['temperature'];
          final pH = indicators['pH'];
          final nitrate = indicators['nitrate'];
          final nitrite = indicators['nitrite'];
          final salt = indicators['salt'];
          return Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Card(
                margin: EdgeInsets.symmetric(vertical: 8.0, horizontal: 16 * fem),
                child: Padding(
                  padding: EdgeInsets.all(20 * fem),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        '$bassinName',
                        style: TextStyle(fontSize: 18.0, fontWeight: FontWeight.bold),
                      ),
                      SizedBox(height: 8.0),
                      Text('Temperature: $temperature'),
                      Text('pH: $pH'),
                      Text('Nitrate: $nitrate'),
                      Text('Nitrite: $nitrite'),
                      Text('Salt: $salt'),
                      Text('Created At: $createdAt'),
                      Text('Updated At: $updatedAt'),
                    ],
                  ),
                ),
              ),
              SizedBox(height: 400.0), // Espacement entre les informations de l'indicateur et le bouton
              Center(
                child: ElevatedButton(
                  onPressed: () {
                    Navigator.push(
                      context,
                      MaterialPageRoute(builder: (context) => IndicateursPage()),
                    );
                  },
                  child: Text(
                    'Voir tous les indicateurs',
                    style: TextStyle(fontSize: 18.0 * fem),
                  ),
                ),
              ),
            ],
          );
        },
      ),
      bottomNavigationBar: NavbarScreen(), // Affichage de la barre de navigation
    );
  }
}
