import 'package:flutter/material.dart';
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

      setState(() {
        indicateurs = indicateursData;
      });
    } catch (e) {
      print('Error: $e');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Indicateurs'),
      ),
      body: indicateurs.isEmpty
          ? Center(
        child: CircularProgressIndicator(),
      )
          : ListView.builder(
        itemCount: indicateurs.length,
        itemBuilder: (BuildContext context, index) {
          final bassinData = indicateurs[index];
          return BassinTile(bassinData: bassinData);
        },
      ),
      bottomNavigationBar: NavbarScreen(),
    );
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
                  style: TextStyle(fontWeight: FontWeight.bold),
                ),
              ),
            ),
            SizedBox(height: 8.0),
            IndicatorRow(title: 'Temperature', value: indicators['temperature'], unit: '°C'),
            Divider(),
            IndicatorRow(title: 'pH', value: indicators['pH'], unit: ''),
            Divider(),
            IndicatorRow(title: 'Nitrate', value: indicators['nitrate'], unit: 'ppm'),
            Divider(),
            IndicatorRow(title: 'Nitrite', value: indicators['nitrite'], unit: 'ppm'),
            Divider(),
            IndicatorRow(title: 'Salt', value: indicators['salt'], unit: ''),
            Divider(),
            IndicatorRow(
              title: 'Created At',
              value: formatDate(indicators['createdAt']),
              unit: '',
            ),
            Divider(),
            IndicatorRow(
              title: 'Hour',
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
    final difference = DateTime.now().difference(dateTime);
    if (difference.inDays > 0) {
      return '$formattedDate (${difference.inDays} days ago)';
    } else if (difference.inHours > 0) {
      return '$formattedDate (${difference.inHours} hours ago)';
    } else if (difference.inMinutes > 0) {
      return '$formattedDate (${difference.inMinutes} minutes ago)';
    } else {
      return formattedDate;
    }
  }

  String formatTime(String dateTimeString) {
    final dateTime = DateTime.parse(dateTimeString);
    final formattedTime = DateFormat.Hm().format(dateTime);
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
