import 'package:cloud_firestore/cloud_firestore.dart';
import '../models/video_model.dart';

class FirestoreService {
  FirestoreService(this._db);
  final FirebaseFirestore _db;

  CollectionReference<Map<String, dynamic>> get _videos => _db.collection('videos');

  Future<void> createVideo(VideoModel video) async {
    await _videos.doc(video.id).set(video.toMap());
  }

  Stream<List<VideoModel>> watchLatestVideos() {
    return _videos
        .orderBy('createdAt', descending: true)
        .limit(50)
        .snapshots()
        .map((snap) => snap.docs.map((d) => VideoModel.fromDoc(d)).toList());
  }
}

final firestoreService = FirestoreService(FirebaseFirestore.instance);