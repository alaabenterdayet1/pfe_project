import 'dart:async';
import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:mobile/screens/dropdownlist_screen/dropdown_list_screen.dart';
import 'package:mobile/screens/indicateur_screen.dart';
import 'package:mobile/screens/navbar_screen.dart';
import 'package:mobile/services/indicateur_service.dart';

class IndicateurScreen extends StatefulWidget {
  @override
  _IndicateurScreenState createState() => _IndicateurScreenState();
}

class _IndicateurScreenState extends State<IndicateurScreen> {
  List<Map<String, dynamic>> indicateurs = [];

  late Timer _timer;

  @override
  void initState() {
    super.initState();
    fetchIndicateurs('bassin1');
    _timer = Timer.periodic(const Duration(seconds: 300), (timer) {
      fetchIndicateurs('bassin1');
    });
  }

  @override
  void dispose() {
    _timer.cancel();
    super.dispose();
  }

  Future<void> fetchIndicateurs(String bassinName) async {
    try {
      final indicateurData =
      await IndicateurService.getLastIndicateurByBassinName(bassinName);
      setState(() {
        indicateurs.clear();
        indicateurs.add(indicateurData);
      });
    } catch (e) {
      print('Error: $e');
    }
  }

  @override
  Widget build(BuildContext context) {
    final screenSize = MediaQuery.of(context).size;
    final isSmallScreen = screenSize.width < 600;

    return Scaffold(
      appBar: AppBar(
        backgroundColor: Colors.white70, // Rendre la barre d'applications transparente
        elevation: 0, // Supprimer l'ombre de la barre d'applications
        title: Text(
          'Dashboard',
          style: GoogleFonts.roboto(
            fontSize: isSmallScreen ? 20.0 : 24.0,
            fontWeight: FontWeight.bold,
          ),
        ),
        actions: [
          DropdownButtonExample(
            onBassinSelected: (bassinName) {
              fetchIndicateurs(bassinName);
            },
          ),
        ],
      ),
      body: indicateurs.isEmpty
          ? Center(
        child: CircularProgressIndicator(),
      )
          : SingleChildScrollView(
        child: Padding(
          padding: const EdgeInsets.all(16.0),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Center(
                child: Text(
                  indicateurs.isNotEmpty ? indicateurs[0]['bassin'] : '',
                  style: TextStyle(
                      fontSize: isSmallScreen ? 20.0 : 24.0,
                      fontWeight: FontWeight.bold),
                ),
              ),
              SizedBox(height: 16.0),
              Row(
                children: [
                  Expanded(
                    child: Card(
                      color: Colors.white70,
                      child: Padding(
                        padding: const EdgeInsets.all(16.0),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            buildMetric(
                                'Temperature',
                                '${indicateurs[0]['indicateurs']['temperature'].toString()}°C',
                                _temperatureStatus(double.parse(indicateurs[0]['indicateurs']['temperature'].toString()))),
                          ],
                        ),
                      ),
                    ),
                  ),
                  SizedBox(width: 16.0),
                  Expanded(
                    child: Card(
                      color: Colors.white70,
                      child: Padding(
                        padding: const EdgeInsets.all(16.0),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            buildMetric(
                                'pH',
                                '${indicateurs[0]['indicateurs']['pH'].toString()}',
                                _phStatus(double.parse(indicateurs[0]['indicateurs']['pH'].toString()))),
                          ],
                        ),
                      ),
                    ),
                  ),
                ],
              ),
              SizedBox(height: 16.0),
              Row(
                children: [
                  Expanded(
                    child: Card(
                      color: Colors.white70,
                      child: Padding(
                        padding: const EdgeInsets.all(16.0),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            buildMetric(
                                'Nitrite',
                                '${indicateurs[0]['indicateurs']['nitrite'].toString()} ppm',
                                _nitriteStatus(double.parse(indicateurs[0]['indicateurs']['nitrite'].toString()))),
                          ],
                        ),
                      ),
                    ),
                  ),
                  SizedBox(width: 16.0),
                  Expanded(
                    child: Card(
                      color: Colors.white70,
                      child: Padding(
                        padding: const EdgeInsets.all(16.0),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            buildMetric(
                                'Nitrate',
                                '${indicateurs[0]['indicateurs']['nitrate'].toString()} ppm',
                                _nitrateStatus(double.parse(indicateurs[0]['indicateurs']['nitrate'].toString()))),
                          ],
                        ),
                      ),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 16.0),
              Center(
                child: Column(
                  children: [
                    const Text(
                      'Readings',
                      style: TextStyle(fontSize: 18.0, fontWeight: FontWeight.bold),
                    ),
                    SizedBox(height: 8.0),
                    DataTable(
                      columns: const [
                        DataColumn(label: Text('Reading')),
                        DataColumn(label: Text('Value')),
                        DataColumn(label: Text('Status')),
                      ],
                      rows: [
                        buildDataRow('Temperature', '${indicateurs[0]['indicateurs']['temperature'].toString()}°C',
                            _temperatureStatus(double.parse(indicateurs[0]['indicateurs']['temperature'].toString()))),
                        buildDataRow('pH', '${indicateurs[0]['indicateurs']['pH'].toString()}',
                            _phStatus(double.parse(indicateurs[0]['indicateurs']['pH'].toString()))),
                        buildDataRow('Nitrite', '${indicateurs[0]['indicateurs']['nitrite'].toString()} ppm',
                            _nitriteStatus(double.parse(indicateurs[0]['indicateurs']['nitrite'].toString()))),
                        buildDataRow('Nitrate', '${indicateurs[0]['indicateurs']['nitrate'].toString()} ppm',
                            _nitrateStatus(double.parse(indicateurs[0]['indicateurs']['nitrate'].toString()))),
                        buildDataRow('Salt', '${indicateurs[0]['indicateurs']['salt'].toString()}',
                            _saltStatus(double.parse(indicateurs[0]['indicateurs']['salt'].toString()))),
                      ],
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
      bottomNavigationBar: NavbarScreen(),
      floatingActionButton: ElevatedButton(
        onPressed: () {
          Navigator.push(
            context,
            MaterialPageRoute(builder: (context) => IndicateursPage()),
          );
        },
        style: ElevatedButton.styleFrom(
          backgroundColor: Colors.white70,
        ),
        child: Icon(Icons.arrow_forward),
      ),
    );
  }

  Widget buildMetric(String title, String value, Widget statusWidget) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
      Text(
      title,
      style: const TextStyle(fontSize: 18.0, fontWeight: FontWeight.bold),
    ),
    const SizedBox(height: 8.0),
    Text(
    value,
    style: const TextStyle(fontSize: 24.0),
    ),
    const SizedBox(height: 8.0),
        statusWidget,
      ],
    );
  }

  DataRow buildDataRow(String reading, String value, Widget statusWidget) {
    return DataRow(
      cells: [
        DataCell(Text(reading)),
        DataCell(Text(value)),
        DataCell(statusWidget),
      ],
    );
  }

  Widget _temperatureStatus(double temperature) {
    Color statusColor = Colors.green;
    String statusText = 'Optimal';

    if (temperature < 20) {
      statusColor = Colors.red;
      statusText = 'Low';
    } else if (temperature > 45) {
      statusColor = Colors.red;
      statusText = 'High';
    }

    return Row(
      children: [
        Text(
          statusText,
          style: TextStyle(color: statusColor),
        ),
      ],
    );
  }

  Widget _phStatus(double pH) {
    Color statusColor = Colors.green;
    String statusText = 'Optimal';

    if (pH < 7) {
      statusColor = Colors.red;
      statusText = 'Low';
    } else if (pH > 7.8) {
      statusColor = Colors.red;
      statusText = 'High';
    }

    return Row(
      children: [
        Text(
          statusText,
          style: TextStyle(color: statusColor),
        ),
      ],
    );
  }

  Widget _nitriteStatus(double nitrite) {
    Color statusColor = Colors.green;
    String statusText = 'Optimal';

    if (nitrite > 0.5) {
      statusColor = Colors.red;
      statusText = 'High';
    }

    return Row(
      children: [
        Text(
          statusText,
          style: TextStyle(color: statusColor),
        ),
      ],
    );
  }

  Widget _nitrateStatus(double nitrate) {
    Color statusColor = Colors.green;
    String statusText = 'Optimal';

    if (nitrate > 6.0) {
      statusColor = Colors.red;
      statusText = 'High';
    }

    return Row(
      children: [
        Text(
          statusText,
          style: TextStyle(color: statusColor),
        ),
      ],
    );
  }

  Widget _saltStatus(double salt) {
    Color statusColor = Colors.green;
    String statusText = 'Optimal';
    if (salt > 100) {
      statusColor = Colors.red;
      statusText = 'High';
    }

    return Row(
      children: [
        Text(
          statusText,
          style: TextStyle(color: statusColor),
        ),
      ],
    );
  }
}
