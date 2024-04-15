import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'package:mobile/screens/navbar_screen.dart';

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
      final response = await http.get(Uri.parse('http://10.0.2.2:8000/indicateurs/lastIndicateursByBassin'));
      if (response.statusCode == 200) {
        final List<dynamic> jsonData = json.decode(response.body);
        setState(() {
          indicateurs = jsonData.map((indicateur) => indicateur as Map<String, dynamic>).toList();
        });
      } else {
        throw Exception('Failed to load indicateurs');
      }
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
        itemBuilder: (BuildContext context,  index) {
          final bassinName = indicateurs[index]['bassin'] ;
          final indicators = indicateurs[index]['indicateurs'] as Map<String, dynamic>;
          final createdAt = indicators['createdAt'] ;
          final updatedAt = indicators['updatedAt'] ;
          final temperature = indicators['temperature'];
          final pH = indicators['pH'] ;
          final nitrate = indicators['nitrate'] ;
          final nitrite = indicators['nitrite'] ;
          final salt = indicators['salt'] ;
          return ListTile(
            title: Text(bassinName),
            subtitle: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [

                Text('Temperature: $temperature'),
                Text('pH: $pH'),
                Text('Nitrate: $nitrate'),
                Text('Nitrite: $nitrite'),
                Text('Salt: $salt'),
                Text('Created At: $createdAt'),
                Text('Updated At: $updatedAt'),
              ],
            ),
          );
        },
      ),
      bottomNavigationBar: NavbarScreen(),
    );
  }
}
