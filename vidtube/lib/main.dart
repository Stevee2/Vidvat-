import 'package:flutter/material.dart';

void main() {
  runApp(const VidtubeApp());
}

class VidtubeApp extends StatelessWidget {
  const VidtubeApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Vidtube',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.red),
        useMaterial3: true,
      ),
      home: const VidtubeHome(),
    );
  }
}

class VidtubeHome extends StatelessWidget {
  const VidtubeHome({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Vidtube'),
      ),
      body: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(
              Icons.ondemand_video,
              size: 96,
              color: Theme.of(context).colorScheme.primary,
            ),
            const SizedBox(height: 16),
            Text(
              'Welcome to Vidtube',
              style: Theme.of(context).textTheme.titleLarge,
              textAlign: TextAlign.center,
            ),
            const SizedBox(height: 8),
            const Text(
              'Your Flutter app is ready to build & deploy.',
              textAlign: TextAlign.center,
            ),
          ],
        ),
      ),
    );
  }
}
