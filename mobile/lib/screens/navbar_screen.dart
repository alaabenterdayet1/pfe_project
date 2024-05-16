import 'package:flutter/material.dart';
import 'package:google_nav_bar/google_nav_bar.dart';
import 'package:mobile/screens/histroriques_screen2.dart';
import 'package:mobile/screens/indicateur_screen2.dart';
import 'package:mobile/screens/settings_screens/account_screen.dart';
import 'package:mobile/screens/stastistic_screen/statistic_bar_screen/stastistique_bar_screen.dart';

import 'notification_screen.dart';




class NavbarScreen extends StatelessWidget {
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
                  MaterialPageRoute(builder: (context) => IndicateurScreen()), // Lien vers IndicateurScreen
                );
              },
            ),
            GButton(
              icon: Icons.stacked_bar_chart_outlined,
              text: 'Statistics',
              onPressed: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) => const StatisticsBarPage()), // Lien vers IndicateurScreen
                );
              },
            ),
            GButton(
              icon: Icons.history_toggle_off_rounded,
              text: 'Historique',
              onPressed: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) =>   HistoriqueScreenPage()), // Lien vers IndicateurScreen
                );
              },
            ),
            GButton(
              icon: Icons.notifications_active_sharp,
              text: 'Alerts',
              onPressed: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) =>  PushNotificationSender()), // Lien vers IndicateurScreen
                );
              },
            ),
            GButton(
              icon: Icons.settings,
              text: 'Settings',
              onPressed: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) =>  const AccountScreen()), // Lien vers IndicateurScreen
                );
              },
            ),
          ],
        ),
      ),
    );
  }
}
