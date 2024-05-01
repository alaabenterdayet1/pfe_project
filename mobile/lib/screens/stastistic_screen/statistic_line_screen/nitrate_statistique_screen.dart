import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';
import 'package:intl/intl.dart';
import 'package:mobile/screens/dropdownlist_screen/dropdown_list_screen.dart';
import 'package:mobile/screens/navbar_screen.dart';
import 'package:mobile/screens/stastistic_screen/statistic_bar_screen/stastistique_bar_screen.dart';
import 'package:mobile/screens/stastistic_screen/statistic_line_screen/nitrite_statistique_screen.dart';
import 'package:mobile/screens/stastistic_screen/statistic_line_screen/pH_statistique_screen.dart';
import 'package:mobile/screens/stastistic_screen/statistic_line_screen/salt_statisitique_screen.dart';
import 'package:mobile/screens/stastistic_screen/statistic_line_screen/stastiques_screen.dart';
import 'package:syncfusion_flutter_charts/charts.dart';

const List<String> list = <String>[
  'Temperature',
  'pH',
  'Nitrate',
  'Nitrite',
  'Salt'
];

class DropdownButtonExample2 extends StatefulWidget {
  const DropdownButtonExample2({Key? key}) : super(key: key);

  @override
  State<DropdownButtonExample2> createState() => _DropdownButtonExample2State();
}

class _DropdownButtonExample2State extends State<DropdownButtonExample2> {
  //dropdownvalue =new value selected
  String dropdownValue = 'Nitrate';
  @override
  Widget build(BuildContext context) {
    return DropdownButton<String>(
      value: dropdownValue,
      icon: const Icon(Icons.arrow_downward),
      elevation: 16,
      style: const TextStyle(color: Colors.black),
      underline: Container(
        height: 2,
        color: Colors.black,
      ),
      onChanged: (String? newValue) {
        setState(() {
          if (newValue != null) {
            dropdownValue = newValue;
            // Naviguer vers la page correspondante en fonction de la valeur sélectionnée
            switch (newValue) {
              case 'pH':
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) => Ph_StatisticsLinePage()),
                );
                break;
              case 'Temperature':
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) => StatisticsPage()),
                );
                break;
              case 'Nitrate':
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) =>  Nitrate_StatisticsLinePage()),
                );
                break;
              case 'Nitrite':
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) => Nitrite_StatisticsLinePage()),
                );
                break;
              case 'Salt':
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) =>   Salt_StatisticsLinePage ()),
                );
                break;

            }
          }
        });
      },
      items: list.map<DropdownMenuItem<String>>((String value) {
        return DropdownMenuItem<String>(
          value: value,
          child: Text(value),
        );
      }).toList(),
    );
  }
}
class Nitrate_StatisticsLinePage extends StatefulWidget {
  @override
  _Nitrate_StatisticsLinePageState createState() => _Nitrate_StatisticsLinePageState();
}

class _Nitrate_StatisticsLinePageState extends State<Nitrate_StatisticsLinePage> {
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

        chartData = lastSevenBassins.map((bassin) {
          final indicateurs = bassin['indicateurs'];
          final createdAt = DateTime.parse(indicateurs['createdAt']);
          final temperature = indicateurs['nitrate'].toDouble();
          final formattedDate = DateFormat('dd-MM').format(createdAt);
          return ChartData(formattedDate, temperature);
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
            icon: Icon(Icons.insert_chart),
            onPressed: () {
              Navigator.push(
                context,
                MaterialPageRoute(builder: (context) => const StatisticsBarPage()),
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
                  child: DropdownButtonExample2(),
                ),
              ],
            ),
          ),
          const SizedBox(height: 25), // Espace ajouté au-dessus du texte Température
          const Text(
            'Nitrate',
            style: TextStyle(
              fontSize: 20, // Taille de police augmentée
              fontWeight: FontWeight.bold,
            ),
            textAlign: TextAlign.center,
          ), // Texte Température
          Expanded(
            child: Center(
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  Expanded(
                    child: SizedBox(
                      width: 370,
                      height: 50, // Hauteur du graphique réduite
                      child: SfCartesianChart(
                        series: <CartesianSeries>[
                          SplineSeries<dynamic, String>(
                            dataSource: chartData,
                            xValueMapper: (dynamic data, _) => data.x,
                            yValueMapper: (dynamic data, _) => data.y,
                          ),
                        ],
                        primaryXAxis: const CategoryAxis(
                          labelPlacement: LabelPlacement.onTicks,
                        ),
                        primaryYAxis: const NumericAxis(

                        ),
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
      bottomNavigationBar: NavbarScreen(),
    );
  }
}

class ChartData {
  final String x;
  final double y;

  ChartData(this.x, this.y);
}
