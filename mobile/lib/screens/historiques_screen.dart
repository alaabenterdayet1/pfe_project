import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:mobile/screens/navbar_screen.dart';

class HistoriqueScreen extends StatefulWidget {
  @override
  _HistoriqueScreenState createState() => _HistoriqueScreenState();
}

class _HistoriqueScreenState extends State<HistoriqueScreen> {
  List<Map<String, dynamic>> _data = [];
  bool _isLoading = true;

  Future<void> _fetchData() async {
    final url = 'http://10.0.2.2:8000/indicateurs/allIndicateursByBassin';

    try {
      final response = await http.get(Uri.parse(url));

      if (response.statusCode == 200) {
        final List<dynamic> responseData = json.decode(response.body);
        setState(() {
          _data = responseData.cast<Map<String, dynamic>>();
          _isLoading = false;
        });
      } else {
        throw Exception('Failed to load data');
      }
    } catch (error) {
      print('Error: $error');
      setState(() {
        _isLoading = false;
      });
    }
  }

  @override
  void initState() {
    super.initState();
    _fetchData();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Historique'),
      ),
      body: _isLoading
          ? Center(
        child: CircularProgressIndicator(),
      )
          : ListView.separated(
        itemCount: _data.length,
        separatorBuilder: (BuildContext context, int index) => SizedBox(),
        itemBuilder: (context, index) {
          final bassin = _data[index]['bassin'];
          final indicateurs = _data[index]['indicateurs'];

          return Column(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              Container(
                margin: EdgeInsets.symmetric(vertical: 10),
                padding: EdgeInsets.all(10),
                decoration: BoxDecoration(
                  border: Border.all(color: Colors.blueGrey),
                  borderRadius: BorderRadius.circular(10),
                ),
                child: Text(
                  '$bassin',
                  style: TextStyle(
                    fontWeight: FontWeight.bold,
                    fontSize: 20,
                    decoration: TextDecoration.underline,
                  ),
                ),
              ),
              SizedBox(height: 10),
              Container(
                padding: EdgeInsets.all(10),
                decoration: BoxDecoration(
                  color: Colors.grey[200],
                  borderRadius: BorderRadius.circular(10),
                ),
                child: ListView.builder(
                  shrinkWrap: true,
                  physics: NeverScrollableScrollPhysics(),
                  itemCount: indicateurs.length,
                  itemBuilder: (context, idx) {
                    final indicateur = indicateurs[idx];
                    final date =
                    DateTime.parse(indicateur['createdAt']);

                    return Column(
                      children: [
                        ListTile(
                          title: Text(
                            'Temperature: ${indicateur['temperature']}',
                          ),
                          subtitle: Text(
                            'Date: ${date.day}/${date.month}/${date.year}',
                          ),
                          trailing: Text(
                            'pH: ${indicateur['pH']}',
                          ),
                        ),
                        if (idx != indicateurs.length - 1) Divider(), // Ajouter une ligne de séparation sauf pour le dernier élément
                      ],
                    );
                  },
                ),
              ),
            ],
          );
        },
      ),
      bottomNavigationBar: NavbarScreen(), // Ajouter le bottomNavigationBar ici
    );
  }
}
