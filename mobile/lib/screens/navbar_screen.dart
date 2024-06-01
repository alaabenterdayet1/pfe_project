import 'package:flutter/material.dart';
import 'package:google_nav_bar/google_nav_bar.dart';
import 'package:mobile/screens/histroriques_screen2.dart';
import 'package:mobile/screens/indicateur_screen2.dart';
import 'package:mobile/screens/settings_screens/account_screen.dart';
import 'package:mobile/screens/stastistic_screen/statistic_bar_screen/stastistique_bar_screen.dart';
import 'package:badges/badges.dart' as badges;
import '../services/notif_services.dart';
import 'notification_screen.dart';


class NavbarScreen extends StatefulWidget {
  @override
  _NavbarScreenState createState() => _NavbarScreenState();
}

class _NavbarScreenState extends State<NavbarScreen> {
  int? _alertCount;

  @override
  void initState() {
    super.initState();
    _fetchAlertCount();
  }

  Future<void> _fetchAlertCount() async {
    try {
      final notificationService = NotificationService();
      final alertCount = await notificationService.fetchTotalIssuesCount();
      setState(() {
        _alertCount = alertCount;
      });
    } catch (e) {
      print('Erreur lors de la récupération du nombre d\'alertes: $e');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Container(
      color: Colors.black,
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 15, vertical: 10),
        child: GNav(
          backgroundColor: Colors.black,
          color: Colors.white,
          activeColor: Colors.white,
          tabBackgroundColor: Colors.grey.shade800,
          gap: 0,
          padding: const EdgeInsets.all(16),
          tabs: [
            GButton(
              icon: Icons.home,
              text: 'Home',
              onPressed: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) => IndicateurScreen()),
                );
              },
            ),
            GButton(
              icon: Icons.stacked_bar_chart_outlined,
              text: 'Statistics',
              onPressed: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) => const StatisticsBarPage()),
                );
              },
            ),
            GButton(
              icon: Icons.history_toggle_off_rounded,
              text: 'Historique',
              onPressed: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) => HistoriqueScreenPage()),
                );
              },
            ),
            GButton(
              icon: Icons.notifications_active_sharp,
              text: '',
              leading: _alertCount != null
                  ? badges.Badge(
                badgeContent: Text(
                  _alertCount.toString(),
                  style: const TextStyle(color: Colors.white),
                ),
                child: const Icon(Icons.notifications_active_sharp, color: Colors.white),
              )
                  : const Icon(Icons.notifications_active_sharp, color: Colors.white),
              onPressed: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) => NotificationScreen()),
                );
              },
            ),
            GButton(
              icon: Icons.settings,
              text: 'Settings',
              onPressed: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) => const AccountScreen()),
                );
              },
            ),
          ],
        ),
      ),
    );
  }
}