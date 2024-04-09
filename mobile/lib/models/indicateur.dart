class IndicateurModel {
  final String id;
  final double temperature;
  final double pH;
  final double nitrate;
  final double nitrite;
  final double salt;
  final String bassin;
  final DateTime createdAt;
  final DateTime updatedAt;

  IndicateurModel({
    required this.id,
    required this.temperature,
    required this.pH,
    required this.nitrate,
    required this.nitrite,
    required this.salt,
    required this.bassin,
    required this.createdAt,
    required this.updatedAt,
  });

  factory IndicateurModel.fromJson(Map<String, dynamic> json) {
    return IndicateurModel(
      id: json['_id'] ?? '',
      temperature: (json['temperature'] as num?)?.toDouble() ?? 0.0,
      pH: (json['pH'] as num?)?.toDouble() ?? 0.0,
      nitrate: (json['nitrate'] as num?)?.toDouble() ?? 0.0,
      nitrite: (json['nitrite'] as num?)?.toDouble() ?? 0.0,
      salt: (json['salt'] as num?)?.toDouble() ?? 0.0,
      bassin: json['bassin'] ?? '',
      createdAt: json['createdAt'] != null ? DateTime.tryParse(json['createdAt']) ?? DateTime.now() : DateTime.now(),
      updatedAt: json['updatedAt'] != null ? DateTime.tryParse(json['updatedAt']) ?? DateTime.now() : DateTime.now(),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'temperature': temperature,
      'pH': pH,
      'nitrate': nitrate,
      'nitrite': nitrite,
      'salt': salt,
      'bassin': bassin,
      'createdAt': createdAt.toIso8601String(),
      'updatedAt': updatedAt.toIso8601String(),
    };
  }
}
