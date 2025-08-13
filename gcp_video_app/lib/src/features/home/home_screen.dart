import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../services/firestore_service.dart';
import '../auth/auth_controller.dart';

class HomeScreen extends ConsumerWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('GCP Video'),
        actions: [
          IconButton(
            onPressed: () {
              ref.read(authControllerProvider.notifier).signOut();
              context.go('/sign-in');
            },
            icon: const Icon(Icons.logout),
            tooltip: 'Sign out',
          ),
        ],
      ),
      floatingActionButton: FloatingActionButton.extended(
        onPressed: () => context.push('/upload'),
        icon: const Icon(Icons.upload),
        label: const Text('Upload'),
      ),
      body: StreamBuilder(
        stream: firestoreService.watchLatestVideos(),
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Center(child: CircularProgressIndicator());
          }
          final videos = snapshot.data ?? [];
          if (videos.isEmpty) {
            return const Center(child: Text('No videos yet'));
          }
          return ListView.separated(
            itemCount: videos.length,
            separatorBuilder: (_, __) => const Divider(height: 1),
            itemBuilder: (context, index) {
              final v = videos[index];
              return ListTile(
                leading: Image.network(v.thumbnailUrl, width: 96, height: 54, fit: BoxFit.cover),
                title: Text(v.title, maxLines: 1, overflow: TextOverflow.ellipsis),
                subtitle: Text(v.description, maxLines: 2, overflow: TextOverflow.ellipsis),
                onTap: () {
                  final uri = Uri(path: '/player', queryParameters: {
                    'url': v.videoUrl,
                    'title': v.title,
                  });
                  context.push(uri.toString());
                },
              );
            },
          );
        },
      ),
    );
  }
}