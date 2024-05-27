import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:intl/intl.dart'; // Importation du package intl
import 'package:mobile/screens/navbar_screen.dart';
import 'package:mobile/services/indicateur_service.dart';

class IndicateursPage extends StatefulWidget {
  @override
  _IndicateursPageState createState() => _IndicateursPageState();
}

class _IndicateursPageState extends State<IndicateursPage> {
  List<Map<String, dynamic>> indicateurs = [];

  @override
  void initState() {
    super.initState();
    fetchIndicateurs();
  }

  Future<void> fetchIndicateurs() async {
    try {
      final indicateursData = await IndicateurService.getLastIndicateursByBassin();
      // Trier les indicateurs par date de création
      indicateursData.sort((a, b) {
        DateTime dateTimeA = DateTime.parse(a['indicateurs']['createdAt']);
        DateTime dateTimeB = DateTime.parse(b['indicateurs']['createdAt']);
        return dateTimeB.compareTo(dateTimeA);
      });

      setState(() {
        indicateurs = indicateursData;
      });
    } catch (e) {
      print('Erreur : $e');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(
          'Indicateurs',
          style: GoogleFonts.lato(
            fontSize: 24.0,
            fontWeight: FontWeight.bold,
          ),
        ),
        backgroundColor: Colors.white, // Changer la couleur de fond de l'appbar si nécessaire
      ),
      body: indicateurs.isEmpty
          ? Center(
        child: CircularProgressIndicator(),
      )
          : ListView.builder(
        itemCount: indicateurs.length,
        itemBuilder: (BuildContext context, index) {
          return BassinGroup(indicateurs: indicateurs, index: index);
        },
      ),
      bottomNavigationBar: NavbarScreen(),
    );
  }
}

class BassinGroup extends StatelessWidget {
  final List<Map<String, dynamic>> indicateurs;
  final int index;

  const BassinGroup({Key? key, required this.indicateurs, required this.index}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final bassinData = indicateurs[index];
    final indicators = bassinData['indicateurs'];
    final createdAt = DateTime.parse(indicators['createdAt']);
    final difference = DateTime.now().difference(createdAt);
    String dateInfo;

    if (difference.inDays == 0) {
      dateInfo = 'Aujourd\'hui';
    } else if (difference.inDays == 1) {
      dateInfo = 'Hier';
    } else if (difference.inDays <= 7) {
      dateInfo = 'Il y a ${difference.inDays} jours';
    } else {
      dateInfo = 'Il y a plus d\'une semaine';
    }

    // Check if it's the first item or if the dateInfo changes
    final bool isFirstItem = index == 0 || dateInfo != getDateInfo(indicateurs[index - 1]);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Show dateInfo only if it's the first item or if it changes
        if (isFirstItem)
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 8.0),
            child: Text(
              dateInfo,
              style: TextStyle(
                fontSize: 18,
                fontWeight: FontWeight.bold,
              ),
            ),
          ),
        BassinTile(bassinData: bassinData),
        SizedBox(height: 10), // Espacement entre les cartes
      ],
    );
  }

  String getDateInfo(Map<String, dynamic> bassinData) {
    final indicators = bassinData['indicateurs'];
    final createdAt = DateTime.parse(indicators['createdAt']);
    final difference = DateTime.now().difference(createdAt);
    if (difference.inDays == 0) {
      return 'Aujourd\'hui';
    } else if (difference.inDays == 1) {
      return 'Hier';
    } else if (difference.inDays <= 7) {
      return 'Il y a ${difference.inDays} jours';
    } else {
      return 'Il y a plus d\'une semaine';
    }
  }
}

class BassinTile extends StatelessWidget {
  final Map<String, dynamic> bassinData;

  const BassinTile({Key? key, required this.bassinData}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    final bassinName = bassinData['bassin'];
    final indicators = bassinData['indicateurs'];

    return Card(
      color: Colors.white70, // Couleur de fond de la carte
      child: Padding(
        padding: const EdgeInsets.all(8.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              padding: EdgeInsets.all(8.0),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(8.0),
              ),
              child: Center(
                child: Text(
                  bassinName,
                  style: const TextStyle(fontWeight: FontWeight.bold),
                ),
              ),
            ),
            const SizedBox(height: 8.0),
            IndicatorRow(title: 'Température', value: indicators['temperature'], unit: '°C'),
            const Divider(),
            IndicatorRow(title: 'pH', value: indicators['pH'], unit: ''),
            const Divider(),
            IndicatorRow(title: 'Nitrate', value: indicators['nitrate'], unit: 'ppm'),
            const Divider(),
            IndicatorRow(title: 'Nitrite', value: indicators['nitrite'], unit: 'ppm'),
            const Divider(),
            IndicatorRow(title: 'Niveau', value: indicators['level'], unit: 'mml'),
            const Divider(),
            IndicatorRow(title: 'Sel', value: indicators['salt'], unit: ''),
            const Divider(),
            IndicatorRow(
              title: 'Créé le',
              value: formatDate(indicators['createdAt']),
              unit: '',
            ),
            const Divider(),
            IndicatorRow(
              title: 'Heure',
              value: formatTime(indicators['createdAt']),
              unit: '',
            ),
          ],
        ),
      ),
    );
  }

  String formatDate(String dateTimeString) {
    final dateTime = DateTime.parse(dateTimeString);
    final formattedDate = DateFormat.yMMMd().format(dateTime);
    return formattedDate;
  }

  String formatTime(String dateTimeString) {
    final dateTime = DateTime.parse(dateTimeString);
    final formattedTime = DateFormat.Hms().format(dateTime);
    return formattedTime;
  }
}

class IndicatorRow extends StatelessWidget {
  final String title;
  final dynamic value;
  final String unit;

  const IndicatorRow({Key? key, required this.title, required this.value, required this.unit})
      : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      children: [
        Text(title),
        SizedBox(width: 8.0),
        Text(
          '$value $unit',
          style: TextStyle(fontWeight: FontWeight.bold),
        ),
      ],
    );
  }
}
