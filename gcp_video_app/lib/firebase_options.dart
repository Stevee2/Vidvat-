import 'package:firebase_core/firebase_core.dart';
import 'package:flutter/foundation.dart';

/// Placeholder Firebase options. Replace with generated file via `flutterfire configure`.
class DefaultFirebaseOptions {
  static FirebaseOptions get currentPlatform {
    if (kIsWeb) {
      return const FirebaseOptions(
        apiKey: 'REPLACE_WITH_API_KEY',
        appId: 'REPLACE_WITH_APP_ID',
        messagingSenderId: 'REPLACE_WITH_SENDER_ID',
        projectId: 'REPLACE_WITH_PROJECT_ID',
        storageBucket: 'REPLACE_WITH_STORAGE_BUCKET',
        authDomain: 'REPLACE_WITH_AUTH_DOMAIN',
      );
    }
    switch (defaultTargetPlatform) {
      case TargetPlatform.android:
        return const FirebaseOptions(
          apiKey: 'REPLACE_WITH_API_KEY',
          appId: 'REPLACE_WITH_APP_ID',
          messagingSenderId: 'REPLACE_WITH_SENDER_ID',
          projectId: 'REPLACE_WITH_PROJECT_ID',
          storageBucket: 'REPLACE_WITH_STORAGE_BUCKET',
        );
      case TargetPlatform.iOS:
        return const FirebaseOptions(
          apiKey: 'REPLACE_WITH_API_KEY',
          appId: 'REPLACE_WITH_APP_ID',
          messagingSenderId: 'REPLACE_WITH_SENDER_ID',
          projectId: 'REPLACE_WITH_PROJECT_ID',
          storageBucket: 'REPLACE_WITH_STORAGE_BUCKET',
          iosBundleId: 'com.example.gcpVideoApp',
        );
      case TargetPlatform.macOS:
        return const FirebaseOptions(
          apiKey: 'REPLACE_WITH_API_KEY',
          appId: 'REPLACE_WITH_APP_ID',
          messagingSenderId: 'REPLACE_WITH_SENDER_ID',
          projectId: 'REPLACE_WITH_PROJECT_ID',
          storageBucket: 'REPLACE_WITH_STORAGE_BUCKET',
          iosBundleId: 'com.example.gcpVideoApp',
        );
      case TargetPlatform.windows:
      case TargetPlatform.linux:
      case TargetPlatform.fuchsia:
        throw UnsupportedError(
          'DefaultFirebaseOptions are not supported for this platform.',
        );
    }
  }
}