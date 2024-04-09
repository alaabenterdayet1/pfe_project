import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';

import '../../../utils.dart';

class Scene extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    double screenWidth = MediaQuery.of(context).size.width;
    double baseWidth = 390; // Largeur de référence
    double fem = screenWidth / baseWidth; // Facteur d'échelle
    double ffem = fem * 0.97; // Facteur d'échelle pour le texte


    return Container(
      width: double.infinity,
      child: Container(
        width: double.infinity,
        height: 897.5 * fem, // Hauteur adaptative en fonction de la largeur de l'écran
        decoration: BoxDecoration(
          color: Color(0xffffffff),
        ),
        child: Container(
          width: double.infinity,
          height: double.infinity,
          decoration: BoxDecoration(
            color: Color(0xfff7f9fc),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              Container(
                padding: EdgeInsets.fromLTRB(64 * fem, 16 * fem, 16 * fem, 8 * fem),
                width: double.infinity,
                height: 72 * fem,
                decoration: BoxDecoration(
                  color: Color(0xfff7f9fc),
                ),
                child: Container(
                  padding: EdgeInsets.fromLTRB(85.67 * fem, 12 * fem, 0 * fem, 12 * fem),
                  width: double.infinity,
                  height: double.infinity,
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.center,
                    children: [
                      Container(
                        margin: EdgeInsets.fromLTRB(0 * fem, 0.75 * fem, 109.67 * fem, 0.75 * fem),
                        height: double.infinity,
                        child: Text(
                          'Dashboard',
                          style: GoogleFonts.publicSans(
                            fontSize: 18 * ffem,
                            fontWeight: FontWeight.w700,
                            height: 1.25 * ffem / fem,
                            letterSpacing: -0.2700000107 * fem,
                            color: Color(0xff0c171c),
                          ),
                        ),
                      ),
                      SizedBox(width: 10 * fem), // Added SizedBox for spacing
                      Container(
                        // Remplacer l'image par une icône de paramètres
                        width: 23 * fem,
                        height: 23* fem,
                        child: Icon(
                          Icons.settings,
                          size: 24 * fem,
                          color: Colors.black,
                        ),
                      ),
                    ],
                  ),
                ),
              ),
                Container(
                // autogroupu9drMt3 (82Nf6DW1ow59WNMUpVu9dR)
                padding: EdgeInsets.fromLTRB(16*fem, 16*fem, 16*fem, 7.5*fem),
                width: double.infinity,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Container(
                      // depth1frame15p3 (8:934)
                      margin: EdgeInsets.fromLTRB(0*fem, 0*fem, 0*fem, 32*fem),
                      width: double.infinity,
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.center,
                        children: [
                          Container(
                            // autogroup93iocJB (82NfFo4PShpejr4Vz593io)
                            margin: EdgeInsets.fromLTRB(0*fem, 0*fem, 0*fem, 16*fem),
                            width: double.infinity,
                            height: 110*fem,
                            child: Row(
                              crossAxisAlignment: CrossAxisAlignment.center,
                              children: [
                                Container(
                                  // depth2frame0i6K (8:935)
                                  margin: EdgeInsets.fromLTRB(0*fem, 0*fem, 16*fem, 0*fem),
                                  padding: EdgeInsets.fromLTRB(24*fem, 24*fem, 24*fem, 24*fem),
                                  width: 171*fem,
                                  height: double.infinity,
                                  decoration: BoxDecoration (
                                    color: Color(0xffe8eff2),
                                    borderRadius: BorderRadius.circular(12*fem),
                                  ),
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.center,
                                    children: [
                                      Container(
                                        // temperaturePy9 (8:938)
                                        margin: EdgeInsets.fromLTRB(0*fem, 0*fem, 27*fem, 8*fem),
                                        child: Text(
                                          'Temperature',
                                          style: SafeGoogleFont (
                                            'Public Sans',
                                            fontSize: 16*ffem,
                                            fontWeight: FontWeight.w500,
                                            height: 1.5*ffem/fem,
                                            color: Color(0xff0c171c),
                                          ),
                                        ),
                                      ),
                                      Container(
                                        // cK67 (8:941)
                                        margin: EdgeInsets.fromLTRB(0*fem, 0*fem, 66*fem, 0*fem),
                                        child: Text(
                                          '22°C',
                                          style: SafeGoogleFont (
                                            'Public Sans',
                                            fontSize: 24*ffem,
                                            fontWeight: FontWeight.w700,
                                            height: 1.25*ffem/fem,
                                            letterSpacing: -0.6000000238*fem,
                                            color: Color(0xff0c171c),
                                          ),
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                                Container(
                                  // depth2frame1DhH (8:942)
                                  padding: EdgeInsets.fromLTRB(24*fem, 24*fem, 24*fem, 24*fem),
                                  width: 171*fem,
                                  height: double.infinity,
                                  decoration: BoxDecoration (
                                    color: Color(0xffe8eff2),
                                    borderRadius: BorderRadius.circular(12*fem),
                                  ),
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    children: [
                                      Container(
                                        // phXT5 (8:945)
                                        margin: EdgeInsets.fromLTRB(0*fem, 0*fem, 0*fem, 8*fem),
                                        child: Text(
                                          'pH',
                                          style: SafeGoogleFont (
                                            'Public Sans',
                                            fontSize: 16*ffem,
                                            fontWeight: FontWeight.w500,
                                            height: 1.5*ffem/fem,
                                            color: Color(0xff0c171c),
                                          ),
                                        ),
                                      ),
                                      Text(
                                        // e1u (8:948)
                                        '7.5',
                                        style: SafeGoogleFont (
                                          'Public Sans',
                                          fontSize: 24*ffem,
                                          fontWeight: FontWeight.w700,
                                          height: 1.25*ffem/fem,
                                          letterSpacing: -0.6000000238*fem,
                                          color: Color(0xff0c171c),
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                              ],
                            ),
                          ),
                          Container(
                            // autogrouplvaoMh1 (82NfWHeEpYsRygYGckLVao)
                            width: double.infinity,
                            height: 110*fem,
                            child: Row(
                              crossAxisAlignment: CrossAxisAlignment.center,
                              children: [
                                Container(
                                  // depth2frame2hF5 (8:949)
                                  margin: EdgeInsets.fromLTRB(0*fem, 0*fem, 16*fem, 0*fem),
                                  padding: EdgeInsets.fromLTRB(24*fem, 24*fem, 46*fem, 24*fem),
                                  height: double.infinity,
                                  decoration: BoxDecoration (
                                    color: Color(0xffe8eff2),
                                    borderRadius: BorderRadius.circular(12*fem),
                                  ),
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.center,
                                    children: [
                                      Container(
                                        // ammoniabLT (8:952)
                                        margin: EdgeInsets.fromLTRB(0*fem, 0*fem, 30*fem, 8*fem),
                                        child: Text(
                                          'Ammonia',
                                          style: SafeGoogleFont (
                                            'Public Sans',
                                            fontSize: 16*ffem,
                                            fontWeight: FontWeight.w500,
                                            height: 1.5*ffem/fem,
                                            color: Color(0xff0c171c),
                                          ),
                                        ),
                                      ),
                                      Text(
                                        // ppmJkf (8:955)
                                        '0.25ppm',
                                        style: SafeGoogleFont (
                                          'Public Sans',
                                          fontSize: 24*ffem,
                                          fontWeight: FontWeight.w700,
                                          height: 1.25*ffem/fem,
                                          letterSpacing: -0.6000000238*fem,
                                          color: Color(0xff0c171c),
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                                Container(
                                  // depth2frame3r1V (8:956)
                                  padding: EdgeInsets.fromLTRB(24*fem, 24*fem, 24*fem, 24*fem),
                                  width: 171*fem,
                                  height: double.infinity,
                                  decoration: BoxDecoration (
                                    color: Color(0xffe8eff2),
                                    borderRadius: BorderRadius.circular(12*fem),
                                  ),
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    children: [
                                      Container(
                                        // nitrateYf1 (8:959)
                                        margin: EdgeInsets.fromLTRB(0*fem, 0*fem, 0*fem, 8*fem),
                                        child: Text(
                                          'Nitrate',
                                          style: SafeGoogleFont (
                                            'Public Sans',
                                            fontSize: 16*ffem,
                                            fontWeight: FontWeight.w500,
                                            height: 1.5*ffem/fem,
                                            color: Color(0xff0c171c),
                                          ),
                                        ),
                                      ),
                                      Text(
                                        // ppmsBV (8:962)
                                        '15ppm',
                                        style: SafeGoogleFont (
                                          'Public Sans',
                                          fontSize: 24*ffem,
                                          fontWeight: FontWeight.w700,
                                          height: 1.25*ffem/fem,
                                          letterSpacing: -0.6000000238*fem,
                                          color: Color(0xff0c171c),
                                        ),
                                      ),
                                    ],
                                  ),
                                ),
                              ],
                            ),
                          ),
                        ],
                      ),
                    ),
                //fermer les crochets
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}


