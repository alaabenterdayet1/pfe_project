import 'package:collection/collection.dart';


class IndcateurPoint{

  final double x;
  final double y;

  IndcateurPoint({required this.x, required this.y});
  
}

List<IndcateurPoint> get indicateurPoint {
  final data = <double>[ 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
return data.mapIndexed((index, element) => IndcateurPoint(x: index.toDouble(), y: element)).toList();



  
 
  }
