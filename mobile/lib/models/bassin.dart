import 'indicateur.dart'; // Importez la classe IndicateurModel

class BassinModel {
  final String id;
  final String name;
  final String status;
  final List<IndicateurModel> indicateurs; // Modifiez le type ici
  final DateTime createdAt;
  final DateTime updatedAt;

  BassinModel({
    required this.id,
    required this.name,
    required this.status,
    required this.indicateurs,
    required this.createdAt,
    required this.updatedAt,
  });

  factory BassinModel.fromJson(Map<String, dynamic> json) {
    // Modifiez la façon dont les indicateurs sont convertis à partir du JSON
    final List<dynamic> indicateursData = json['indicateurs'] ?? [];
    final List<IndicateurModel> indicateursList = indicateursData.map((e) => IndicateurModel.fromJson(e)).toList();

    return BassinModel(
      id: json['_id'] ?? '',
      name: json['name'] ?? '',
      status: json['status'] ?? '',
      indicateurs: indicateursList,
      createdAt: json['createdAt'] != null ? DateTime.tryParse(json['createdAt']) ?? DateTime.now() : DateTime.now(),
      updatedAt: json['updatedAt'] != null ? DateTime.tryParse(json['updatedAt']) ?? DateTime.now() : DateTime.now(),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'name': name,
      'status': status,
      'createdAt': createdAt.toIso8601String(),
      'updatedAt': updatedAt.toIso8601String(),
    };
  }
}
