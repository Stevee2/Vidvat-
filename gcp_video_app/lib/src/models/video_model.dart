import 'package:cloud_firestore/cloud_firestore.dart';

class VideoModel {
  final String id;
  final String ownerId;
  final String title;
  final String description;
  final String videoUrl;
  final String thumbnailUrl;
  final int durationMs;
  final int views;
  final int likes;
  final DateTime createdAt;

  const VideoModel({
    required this.id,
    required this.ownerId,
    required this.title,
    required this.description,
    required this.videoUrl,
    required this.thumbnailUrl,
    required this.durationMs,
    required this.views,
    required this.likes,
    required this.createdAt,
  });

  Map<String, dynamic> toMap() {
    return {
      'ownerId': ownerId,
      'title': title,
      'description': description,
      'videoUrl': videoUrl,
      'thumbnailUrl': thumbnailUrl,
      'durationMs': durationMs,
      'views': views,
      'likes': likes,
      'createdAt': Timestamp.fromDate(createdAt),
    };
  }

  factory VideoModel.fromDoc(DocumentSnapshot<Map<String, dynamic>> doc) {
    final data = doc.data()!;
    return VideoModel(
      id: doc.id,
      ownerId: data['ownerId'] as String,
      title: data['title'] as String,
      description: data['description'] as String? ?? '',
      videoUrl: data['videoUrl'] as String,
      thumbnailUrl: data['thumbnailUrl'] as String,
      durationMs: (data['durationMs'] as num).toInt(),
      views: (data['views'] as num?)?.toInt() ?? 0,
      likes: (data['likes'] as num?)?.toInt() ?? 0,
      createdAt: (data['createdAt'] as Timestamp).toDate(),
    );
  }
}