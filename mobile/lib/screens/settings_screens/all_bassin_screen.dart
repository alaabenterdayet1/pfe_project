import 'package:flutter/material.dart';
import '../../services/bassin_services.dart';

class AllBassinsScreen extends StatefulWidget {
  @override
  _AllBassinsScreenState createState() => _AllBassinsScreenState();
}

class _AllBassinsScreenState extends State<AllBassinsScreen> {
  final BassinService _bassinService = BassinService();
  List<dynamic> _bassins = [];
  final _nameController = TextEditingController();
  final _formKey = GlobalKey<FormState>();

  @override
  void initState() {
    super.initState();
    _fetchBassins();
  }

  Future<void> _fetchBassins() async {
    try {
      final bassins = await _bassinService.getAllBassins();
      setState(() {
        _bassins = bassins;
      });
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Failed to load bassins: $e')),
      );
    }
  }

  Future<void> _addBassin() async {
    if (_formKey.currentState!.validate()) {
      try {
        final response = await _bassinService.addBassin({
          'name': _nameController.text,
        });
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text(response['message'])),
        );
        _fetchBassins(); // Refresh the list after adding
        _nameController.clear(); // Clear the input field
      } catch (e) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Failed to add bassin: $e')),
        );
      }
    }
  }

  Future<void> _confirmDeleteBassin(String id, String name) async {
    final TextEditingController _confirmationController = TextEditingController();

    showDialog(
      context: context,
      builder: (BuildContext context) {
        return AlertDialog(
          title: Text('Confirm Deletion'),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: <Widget>[
              Text('Please enter the name of the bassin to confirm deletion:'),
              SizedBox(height: 10),
              TextField(
                controller: _confirmationController,
                decoration: InputDecoration(
                  labelText: 'Bassin Name',
                  border: OutlineInputBorder(),
                  filled: true,
                  fillColor: Colors.grey[200],
                ),
              ),
            ],
          ),
          actions: <Widget>[
            TextButton(
              onPressed: () {
                Navigator.of(context).pop();
              },
              child: Text('Cancel', style: TextStyle(color: Colors.black)),
            ),
            TextButton(
              onPressed: () async {
                if (_confirmationController.text == name) {
                  Navigator.of(context).pop();
                  await _deleteBassin(id, name);
                } else {
                  ScaffoldMessenger.of(context).showSnackBar(
                    SnackBar(content: Text('Bassin name does not match')),
                  );
                }
              },
              child: Text('Delete', style: TextStyle(color: Colors.red)),
            ),
          ],
        );
      },
    );
  }

  Future<void> _deleteBassin(String id, String name) async {
    try {
      final response = await _bassinService.deleteBassin(id, name);
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(response['message'])),
      );
      _fetchBassins(); // Refresh the list after deleting
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('Failed to delete bassin: $e')),
      );
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text('All Bassins'),
      ),
      body: Column(
        children: <Widget>[
          Padding(
            padding: EdgeInsets.all(16.0),
            child: Form(
              key: _formKey,
              child: Row(
                children: <Widget>[
                  Expanded(
                    child: Container(
                      height: 50,
                      child: TextFormField(
                        controller: _nameController,
                        decoration: InputDecoration(
                          labelText: 'Bassin Name',
                          border: OutlineInputBorder(),
                          filled: true,
                          fillColor: Colors.grey[200],
                        ),
                        validator: (value) {
                          if (value!.isEmpty) {
                            return 'Please enter a name';
                          }
                          return null;
                        },
                      ),
                    ),
                  ),
                  SizedBox(width: 10),
                  Container(
                    height: 50,
                    decoration: BoxDecoration(
                      color: Colors.white,
                      border: Border.all(color: Colors.black),
                      borderRadius: BorderRadius.circular(5.0),
                    ),
                    child: TextButton(
                      onPressed: _addBassin,
                      child: Text(
                        'Add',
                        style: TextStyle(color: Colors.black),
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
          Expanded(
            child: ListView.builder(
              itemCount: _bassins.length,
              itemBuilder: (context, index) {
                final bassin = _bassins[index];
                return Card(
                  color: Colors.grey[200],
                  margin: EdgeInsets.symmetric(vertical: 8.0, horizontal: 16.0),
                  child: ListTile(
                    title: Text(bassin['name']),
                    trailing: IconButton(
                      icon: Icon(Icons.delete),
                      onPressed: () => _confirmDeleteBassin(bassin['_id'], bassin['name']),
                      color: Colors.red,
                    ),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}
