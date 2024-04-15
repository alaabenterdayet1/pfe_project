import 'package:flutter/material.dart';
import 'package:mobile/services/bassin_services.dart';

class DropdownButtonExample extends StatefulWidget {
  final Function(String)? onBassinSelected; // Ajout de la fonction de rappel
  const DropdownButtonExample({Key? key, this.onBassinSelected}) : super(key: key);

  @override
  State<DropdownButtonExample> createState() => _DropdownButtonExampleState();
}

class _DropdownButtonExampleState extends State<DropdownButtonExample> {
  String dropdownValue = '';
  final BassinService bassinService = BassinService();
  List<String> bassinsList = [];

  @override
  void initState() {
    super.initState();
    loadBassinsNames();
  }

  Future<void> loadBassinsNames() async {
    try {
      List<String> bassinsNames = await bassinService.getAllBassinsNames();
      setState(() {
        bassinsList = bassinsNames;
        dropdownValue = bassinsList.isNotEmpty ? bassinsList.first : '';
      });
    } catch (e) {
      print('Failed to load bassins names: $e');
    }
  }

  @override
  Widget build(BuildContext context) {
    return DropdownButton<String>(
      value: dropdownValue,
      icon: const Icon(Icons.arrow_downward),
      elevation: 16,
      style: const TextStyle(color: Colors.deepPurple),
      underline: Container(
        height: 2,
        color: Colors.deepPurpleAccent,
      ),
      onChanged: (String? value) {
        setState(() {
          dropdownValue = value!;
        });
        // Appel de la fonction de rappel avec le nom du bassin sélectionné
        if (widget.onBassinSelected != null) {
          widget.onBassinSelected!(dropdownValue);
        }
      },
      items: bassinsList.map<DropdownMenuItem<String>>((String value) {
        return DropdownMenuItem<String>(
          value: value,
          child: Text(value),
        );
      }).toList(),
    );
  }
}
