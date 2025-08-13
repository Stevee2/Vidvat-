import 'dart:io';
import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:image_picker/image_picker.dart';
import 'package:uuid/uuid.dart';
import 'package:video_thumbnail/video_thumbnail.dart';

import '../../models/video_model.dart';
import '../../services/firestore_service.dart';
import '../../services/storage_service.dart';
import '../auth/auth_repository.dart';

class UploadScreen extends ConsumerStatefulWidget {
  const UploadScreen({super.key});

  @override
  ConsumerState<UploadScreen> createState() => _UploadScreenState();
}

class _UploadScreenState extends ConsumerState<UploadScreen> {
  final TextEditingController _titleController = TextEditingController();
  final TextEditingController _descController = TextEditingController();
  XFile? _pickedVideo;
  bool _isUploading = false;

  Future<void> _pickVideo() async {
    final picker = ImagePicker();
    final video = await picker.pickVideo(source: ImageSource.gallery, maxDuration: const Duration(minutes: 30));
    if (video != null) {
      setState(() => _pickedVideo = video);
    }
  }

  Future<void> _upload() async {
    final user = ref.read(currentUserProvider);
    if (user == null) return;
    if (_pickedVideo == null) return;

    setState(() => _isUploading = true);
    try {
      final videoBytes = await File(_pickedVideo!.path).readAsBytes();
      final thumbnailBytes = await VideoThumbnail.thumbnailData(
        video: _pickedVideo!.path,
        imageFormat: ImageFormat.JPEG,
        maxHeight: 360,
        maxWidth: 640,
        quality: 80,
      );

      if (thumbnailBytes == null) throw Exception('Failed to create thumbnail');

      final id = const Uuid().v4();
      final videoPath = 'videos/${user.uid}/$id.mp4';
      final thumbPath = 'thumbnails/${user.uid}/$id.jpg';

      final videoUrl = await storageService.uploadBytes(
        path: videoPath,
        data: videoBytes,
        contentType: 'video/mp4',
      );
      final thumbUrl = await storageService.uploadBytes(
        path: thumbPath,
        data: Uint8List.fromList(thumbnailBytes),
        contentType: 'image/jpeg',
      );

      final model = VideoModel(
        id: id,
        ownerId: user.uid,
        title: _titleController.text.trim().isEmpty ? 'Untitled' : _titleController.text.trim(),
        description: _descController.text.trim(),
        videoUrl: videoUrl,
        thumbnailUrl: thumbUrl,
        durationMs: await _estimateDurationMs(_pickedVideo!.path),
        views: 0,
        likes: 0,
        createdAt: DateTime.now(),
      );
      await firestoreService.createVideo(model);
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Upload complete')));
        Navigator.of(context).pop();
      }
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Upload failed: $e')));
      }
    } finally {
      if (mounted) setState(() => _isUploading = false);
    }
  }

  Future<int> _estimateDurationMs(String path) async {
    // Estimation placeholder. For accurate duration, consider using video_player to probe metadata.
    return 0;
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Upload video')),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            TextField(
              controller: _titleController,
              decoration: const InputDecoration(labelText: 'Title'),
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _descController,
              decoration: const InputDecoration(labelText: 'Description'),
              maxLines: 3,
            ),
            const SizedBox(height: 12),
            OutlinedButton.icon(
              onPressed: _isUploading ? null : _pickVideo,
              icon: const Icon(Icons.video_file),
              label: Text(_pickedVideo == null ? 'Pick a video' : 'Video selected'),
            ),
            const SizedBox(height: 20),
            FilledButton.icon(
              onPressed: _isUploading ? null : _upload,
              icon: const Icon(Icons.cloud_upload),
              label: Text(_isUploading ? 'Uploading...' : 'Upload'),
            ),
          ],
        ),
      ),
    );
  }
}