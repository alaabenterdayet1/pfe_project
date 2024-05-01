import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';
import 'package:intl/intl.dart';
import 'package:mobile/screens/dropdownlist_screen/dropdown_list_screen.dart';
import 'package:mobile/screens/navbar_screen.dart';
import 'package:mobile/screens/stastistic_screen/statistic_line_screen/stastiques_screen.dart';
import 'package:syncfusion_flutter_charts/charts.dart';
import 'package:mobile/screens/dropdownlist_screen/dropdown_list_screen1.dart';

class StatisticsBarPage extends StatefulWidget {
  const StatisticsBarPage({super.key});

  @override
  _StatisticsBarPageState createState() => _StatisticsBarPageState();
}

class _StatisticsBarPageState extends State<StatisticsBarPage> {
  List<ChartData> chartData = [];
  String selectedBassin = 'bassin1';

  Future<void> fetchIndicateursByBassinName(String bassinName) async {
    final response = await http.get(Uri.parse(
        'http://10.0.2.2:8000/indicateurs/allIndicateursByBassinName/$bassinName'));

    if (response.statusCode == 200) {
      setState(() {
        final List<dynamic> bassinsWithIndicateurs =
        json.decode(response.body);

        bassinsWithIndicateurs.sort((a, b) {
          final DateTime dateA =
          DateTime.parse(a['indicateurs']['createdAt']);
          final DateTime dateB =
          DateTime.parse(b['indicateurs']['createdAt']);
          return dateA.compareTo(dateB);
        });

        final List<dynamic> lastSevenBassins =
        bassinsWithIndicateurs.take(7).toList();

        chartData = lastSevenBassins.asMap().entries.map((entry) {
          final indicateurs = entry.value['indicateurs'];
          final createdAt = DateTime.parse(indicateurs['createdAt']);
          final temperature = indicateurs['temperature'].toDouble();
          final formattedDate = DateFormat('dd-MM').format(createdAt);
          return ChartData(formattedDate, temperature, entry.key);
        }).toList();
      });
    } else {
      throw Exception('Failed to load data');
    }
  }

  @override
  void initState() {
    super.initState();
    fetchIndicateursByBassinName(selectedBassin);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Statistics'),
        actions: [
          IconButton(
            icon: const Icon(Icons.stacked_line_chart_sharp),
            onPressed: () {
              Navigator.push(
                context,
                MaterialPageRoute(builder: (context) => StatisticsPage()),
              );
            },
          ),
        ],
      ),
      body: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 10.0),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Expanded(
                  child: DropdownButtonExample(
                    onBassinSelected: (String selectedBassin) {
                      setState(() {
                        this.selectedBassin = selectedBassin;
                      });
                      fetchIndicateursByBassinName(selectedBassin);
                    },
                  ),
                ),
                const SizedBox(width: 180), // Espacement ajouté
                const Expanded(
                  child: DropdownButtonExample1(),
                ),
              ],
            ),
          ),
          SizedBox(height: 20), // Espace ajouté au-dessus du texte Température
          const Text(
            'Température',
            style: TextStyle(
              fontSize: 20, // Taille de police augmentée
              fontWeight: FontWeight.bold,
            ),
            textAlign: TextAlign.center,
          ), // Texte Température
          SizedBox(height: 10), // Espace ajouté entre le texte et le graphique
          Expanded(
            child: Center(
              child: SizedBox(
                width: 370,
                height: 500, // Hauteur du graphique réduite
                child: SfCartesianChart(
                  primaryXAxis: CategoryAxis(), // Ajout de l'axe des x
                  primaryYAxis: NumericAxis(), // Ajout de l'axe des y
                  series: <CartesianSeries>[
                    ColumnSeries<ChartData, String>(
                      dataSource: chartData,
                      xValueMapper: (ChartData data, _) => data.x,
                      yValueMapper: (ChartData data, _) => data.y,
                      pointColorMapper: (ChartData data, _) =>
                          _getBarColor(data.index), // Couleur différente pour chaque barre
                    ),
                  ],
                ),
              ),
            ),
          ),
        ],
      ),
      bottomNavigationBar: NavbarScreen(),
    );
  }

  Color _getBarColor(int? index) {
    // Définition de différentes couleurs pour les barres
    final List<Color> colors = [
      Colors.blue,
      Colors.green,
      Colors.orange,
      Colors.red,
      Colors.purple,
      Colors.yellow,
      Colors.teal,
    ];

    // Retourne une couleur en fonction de l'index s'il n'est pas null
    // Sinon, retourne une couleur par défaut
    if (index != null) {
      return colors[index % colors.length];
    } else {
      return Colors.grey; // Couleur par défaut pour les cas où l'index est null
    }
  }
}

class ChartData {
  final String x;
  final double y;
  final int? index; // Changer le type de l'index en int?

  ChartData(this.x, this.y, this.index);
}
