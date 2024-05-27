import 'package:flutter/material.dart';
import 'package:flutter/cupertino.dart';
import 'package:language_picker/languages.dart';
import 'package:language_picker/language_picker.dart';
import 'account_screen.dart';

class LanguageList extends StatefulWidget {
  LanguageList({Key? key, required this.title}) : super(key: key);

  final String title;

  @override
  _LanguageListState createState() => _LanguageListState();
}

class _LanguageListState extends State<LanguageList> {
  // ignore: unused_field
  Language _selectedDialogLanguage = Languages.english;
  // ignore: unused_field
  Language _selectedCupertinoLanguage = Languages.english;

  Map<String, String> translations = {
    'en': 'Hello',
    'ko': '안녕하세요',
    'fr': 'Bonjour',
    'es': 'Hola',
  };

  String _getTranslation(Language language) {
    return translations[language.isoCode] ?? 'Hello';
  }

  Widget _buildDialogItem(Language language) => Row(
    children: <Widget>[
      Text(language.name),
      SizedBox(width: 8.0),
      Flexible(child: Text("(${language.isoCode})"))
    ],
  );

  void _openLanguagePickerDialog() => showDialog(
    context: context,
    builder: (context) => Theme(
      data: Theme.of(context).copyWith(primaryColor: Colors.pink),
      child: LanguagePickerDialog(
        titlePadding: EdgeInsets.all(8.0),
        searchCursorColor: Colors.pinkAccent,
        searchInputDecoration: InputDecoration(hintText: 'Search...'),
        isSearchable: true,
        title: Text('Select your language'),
        onValuePicked: (Language language) => setState(() {
          _selectedDialogLanguage = language;
          Navigator.push(
            context,
            MaterialPageRoute(
              builder: (context) => AccountScreen(),
            ),
          );
        }),
        itemBuilder: _buildDialogItem,
      ),
    ),
  );

  void _openCupertinoLanguagePicker() => showCupertinoModalPopup<void>(
      context: context,
      builder: (BuildContext context) {
        return LanguagePickerCupertino(
          pickerSheetHeight: 200.0,
          onValuePicked: (Language language) => setState(() {
            _selectedCupertinoLanguage = language;
            Navigator.push(
              context,
              MaterialPageRoute(
                builder: (context) => AccountScreen(),
              ),
            );
          }),
        );
      });

  Widget _buildCupertinoItem(Language language) => Row(
    children: <Widget>[
      Text("+${language.name}"),
      SizedBox(width: 8.0),
      Flexible(child: Text(language.name))
    ],
  );

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(widget.title),
      ),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: <Widget>[
            Expanded(
              child: Center(
                child: MaterialButton(
                  child: Text("Push"),
                  onPressed: _openLanguagePickerDialog,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
