import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:intl/intl.dart'; // Importation nécessaire pour DateFormat
import 'package:mobile/screens/dropdownlist_screen/dropdown_list_screen.dart';
import 'package:mobile/screens/historiques_screen.dart';
import 'package:mobile/services/bassin_services.dart';
import 'package:mobile/screens/navbar_screen.dart';

class HistoriqueScreenPage extends StatefulWidget {
  @override
  _HistoriqueScreenPageState createState() => _HistoriqueScreenPageState();
}

class _HistoriqueScreenPageState extends State<HistoriqueScreenPage> {
  List<dynamic> indicateurs = [];
  bool isLoading = false;
  final BassinService bassinService = BassinService();
  String selectedBassin = 'bassin1';
  DateTime? selectedDate; // Date sélectionnée pour le filtre

  @override
  void initState() {
    super.initState();
    loadBassinsNames();
    fetchIndicateurs(selectedBassin);
  }

  Future<void> fetchIndicateurs(String bassinName) async {
    setState(() {
      isLoading = true;
    });
    final response = await http.get(Uri.parse('http://10.0.2.2:8000/indicateurs/allIndicateursByBassinName/$bassinName'));
    if (response.statusCode == 200) {
      List<dynamic> fetchedIndicateurs = json.decode(response.body);
      fetchedIndicateurs.sort((a, b) => DateTime.parse(b['indicateurs']['createdAt']).compareTo(DateTime.parse(a['indicateurs']['createdAt'])));
      setState(() {
        indicateurs = fetchedIndicateurs;
        isLoading = false;
      });
    } else {
      throw Exception('Échec du chargement des indicateurs');
    }
  }

  Future<void> loadBassinsNames() async {
    try {
      List<String> bassinsNames = await bassinService.getAllBassinsNames();
      setState(() {
        selectedBassin = bassinsNames.isNotEmpty ? bassinsNames.first : '';
      });
    } catch (e) {
      print('Échec du chargement des noms de bassins : $e');
    }
  }

  Future<void> _selectDate(BuildContext context) async {
    final DateTime? picked = await showDatePicker(
      context: context,
      initialDate: DateTime.now(),
      firstDate: DateTime(2020),
      lastDate: DateTime.now(),
      builder: (BuildContext context, Widget? child) {
        return Theme(
          data: ThemeData.light().copyWith(
            primaryColor: Colors.grey, // Couleur du texte du header (bouton OK)
            hintColor: Colors.black, // Couleur du bouton Annuler
            colorScheme: const ColorScheme.light(
              primary: Colors.blueGrey, // Couleur du bouton OK
              onPrimary: Colors.white, // Couleur du texte du bouton OK
              surface: Colors.white, // Fond du sélecteur de date
              onSurface: Colors.black, // Couleur du texte des dates
            ),
            dialogBackgroundColor: Colors.white, // Fond du dialogue
          ),
          child: child!,
        );
      },
    );
    if (picked != null && picked != selectedDate) {
      setState(() {
        selectedDate = picked;
      });
      _filterIndicateursByDate();
    }
  }

  void _filterIndicateursByDate() {
    if (selectedDate == null) return;
    setState(() {
      indicateurs = indicateurs.where((indicateur) {
        final createdAt = DateTime.parse(indicateur['indicateurs']['createdAt']);
        return createdAt.year == selectedDate!.year &&
            createdAt.month == selectedDate!.month &&
            createdAt.day == selectedDate!.day;
      }).toList();
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Historiques'),
        backgroundColor: Colors.white, // Couleur de fond de l'appbar
        actions: [
          Padding(
            padding: const EdgeInsets.all(8.0),
            child: DropdownButtonExample(
              onBassinSelected: (value) {
                setState(() {
                  selectedBassin = value;
                });
                fetchIndicateurs(selectedBassin);
              },
            ),
          ),
          IconButton(
            icon: Icon(Icons.filter_alt),
            onPressed: () => _selectDate(context),
          ),
        ],
      ),
      body: isLoading
          ? Center(
        child: CircularProgressIndicator(),
      )
          : indicateurs.isEmpty
          ? Center(
        child: Text('Aucun indicateur à afficher'),
      )
          : ListView.builder(
        itemCount: indicateurs.length,
        itemBuilder: (context, index) {
          final indicateur = indicateurs[index];
          final createdAt = DateTime.parse(indicateur['indicateurs']['createdAt']);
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

          // Vérifiez si c'est le premier élément ou si le dateInfo change
          final bool isFirstItem = index == 0 || dateInfo != getDateInfo(indicateurs[index - 1]);

          return Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Afficher dateInfo seulement si c'est le premier élément ou si ça change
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
              Card(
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
                            indicateur['bassin'],
                            style: const TextStyle(fontWeight: FontWeight.bold),
                          ),
                        ),
                      ),
                      const SizedBox(height: 8.0),
                      IndicatorRow(title: 'Température', value: indicateur['indicateurs']['temperature'], unit: '°C'),
                      const Divider(),
                      IndicatorRow(title: 'pH', value: indicateur['indicateurs']['pH'], unit: ''),
                      const Divider(),
                      IndicatorRow(title: 'Nitrate', value: indicateur['indicateurs']['nitrate'], unit: 'ppm'),
                      const Divider(),
                      IndicatorRow(title: 'Nitrite', value: indicateur['indicateurs']['nitrite'], unit: 'ppm'),
                      const Divider(),
                      IndicatorRow(title: 'Niveau', value: indicateur['indicateurs']['level'], unit: 'mml'),
                      const Divider(),
                      IndicatorRow(title: 'Sel', value: indicateur['indicateurs']['salt'], unit: ''),
                      const Divider(),
                      IndicatorRow(
                        title: 'Créé le',
                        value: formatDate(indicateur['indicateurs']['createdAt']),
                        unit: '',
                      ),
                      const Divider(),
                      IndicatorRow(
                        title: 'Heure',
                        value: formatTime(indicateur['indicateurs']['createdAt']),
                        unit: '',
                      ),
                    ],
                  ),
                ),
              ),
              SizedBox(height: 10), // Espacement entre les cartes
            ],
          );
        },
      ),
      bottomNavigationBar: NavbarScreen(),
      floatingActionButton: Container(
        decoration: BoxDecoration(
          color: Colors.white.withOpacity(0.5), // Couleur de fond du conteneur transparent
          borderRadius: BorderRadius.circular(25.0), // Bords arrondis du conteneur
        ),
        child: FloatingActionButton(
          onPressed: () {
            Navigator.push(
              context,
              MaterialPageRoute(builder: (context) => HistoriqueScreen()),
            );
          },
          backgroundColor: Colors.transparent, // Fond transparent du bouton flottant
          child: Icon(
            Icons.arrow_forward,
            color: Colors.white, // Couleur de l'icône
          ),
        ),
      ),
    );
  }

  String formatDate(String dateTimeString) {
    final dateTime = DateTime.parse(dateTimeString);
    final formattedDate = DateFormat.yMMMd().format(dateTime);
    final difference = DateTime.now().difference(dateTime);
    if (difference.inDays > 0) {
      return '$formattedDate (Il y a ${difference.inDays} jours)';
    } else if (difference.inHours > 0) {
      return '$formattedDate (Il y a ${difference.inHours} heures)';
    } else if (difference.inMinutes > 0) {
      return '$formattedDate (Il y a ${difference.inMinutes} minutes)';
    } else {
      return formattedDate;
    }
  }

  String formatTime(String dateTimeString) {
    final dateTime = DateTime.parse(dateTimeString);
    final formattedTime = DateFormat.Hms().format(dateTime);
    return formattedTime;
  }

  String getDateInfo(Map<String, dynamic> indicateur) {
    final createdAt = DateTime.parse(indicateur['indicateurs']['createdAt']);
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
