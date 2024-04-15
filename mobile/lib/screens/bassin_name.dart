import 'package:flutter/material.dart';

import '../services/bassin_services.dart';


class BassinNamePage extends StatefulWidget {
  @override
  _BassinNamePageState createState() => _BassinNamePageState();
}

class _BassinNamePageState extends State<BassinNamePage> {
  final BassinService _bassinService = BassinService();
  List<String> _bassins = [];

  @override
  void initState() {
    super.initState();
    _loadBassinsNames();
  }

  Future<void> _loadBassinsNames() async {
    try {
      List<String> bassins = await _bassinService.getAllBassinsNames();
      setState(() {
        _bassins = bassins;
      });
    } catch (e) {
      print('Failed to load bassins names: $e');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('Noms des Bassins'),
      ),
      body: _bassins.isEmpty
          ? Center(child: CircularProgressIndicator())
          : ListView.builder(
              itemCount: _bassins.length,
              itemBuilder: (context, index) {
                return ListTile(
                  title: Text(_bassins[index]),
                );
              },
            ),
    );
  }
}
