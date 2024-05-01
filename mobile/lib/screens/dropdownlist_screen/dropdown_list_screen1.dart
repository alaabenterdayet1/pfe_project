import 'package:flutter/material.dart';
import 'package:mobile/screens/stastistic_screen/statistic_bar_screen/nitrate_statistique_bar_screen.dart';
import 'package:mobile/screens/stastistic_screen/statistic_bar_screen/nitrite_statistique_bar_screen.dart';
import 'package:mobile/screens/stastistic_screen/statistic_bar_screen/ph_stastistique_bar_screen.dart';
import 'package:mobile/screens/stastistic_screen/statistic_bar_screen/salt_statistique_bar_screen.dart';
import 'package:mobile/screens/stastistic_screen/statistic_bar_screen/stastistique_bar_screen.dart';

const List<String> list = <String>['Temperature', 'pH', 'Nitrate', 'Nitrite', 'Salt'];

class DropdownButtonExample1 extends StatefulWidget {
  const DropdownButtonExample1({Key? key}) : super(key: key);

  @override
  State<DropdownButtonExample1> createState() => _DropdownButtonExample1State();
}

class _DropdownButtonExample1State extends State<DropdownButtonExample1> {
 //dropdownvalue =new value selected
  String dropdownValue = 'Temperature';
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
                  MaterialPageRoute(builder: (context) => const Ph_StatisticsBarPage()),
                );
                break;
              case 'Temperature':
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) => const StatisticsBarPage()),
                );
                break;
            // Ajoutez d'autres cas pour les autres valeurs si nécessaire
              case 'Nitrate':
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) => const Nitrate_StatisticsBarPage ()),
                );
                    break;
                 case 'Nitrite':
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) => const Nitrite_StatisticsBarPage ()),
                );
                    break;
                 case 'Salt':
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) => const Salt_StatisticsBarPage ()),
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
