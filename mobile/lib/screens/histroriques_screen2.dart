import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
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
      throw Exception('Failed to load indicateurs');
    }
  }

  @override
  void initState() {
    super.initState();
    loadBassinsNames();
    fetchIndicateurs(selectedBassin);
  }

  Future<void> loadBassinsNames() async {
    try {
      List<String> bassinsNames = await bassinService.getAllBassinsNames();
      setState(() {
        selectedBassin = bassinsNames.isNotEmpty ? bassinsNames.first : '';
      });
    } catch (e) {
      print('Failed to load bassins names: $e');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Historiques'),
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
          return Container(
            height: 200,
            child: Card(
              child: ListTile(
                title: Text('Bassin: ${indicateur['bassin']}'),
                subtitle: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text('Température: ${indicateur['indicateurs']['temperature']}'),
                    Text('pH: ${indicateur['indicateurs']['pH']}'),
                    Text('Nitrate: ${indicateur['indicateurs']['nitrate']}'),
                    Text('Nitrite: ${indicateur['indicateurs']['nitrite']}'),
                    Text('Sel: ${indicateur['indicateurs']['salt']}'),
                    Text('Date: ${DateTime.parse(indicateur['indicateurs']['createdAt']).toString()}'),
                  ],
                ),
              ),
            ),
          );
        },
      ),
      bottomNavigationBar: NavbarScreen(),
      floatingActionButton: FloatingActionButton(
        onPressed: () {
          Navigator.push(
            context,
            MaterialPageRoute(builder: (context) => HistoriqueScreen()), // Redirection vers HistoriqueScreen
          );
        },
        child: Icon(Icons.history),
      ),
    );
  }
}
