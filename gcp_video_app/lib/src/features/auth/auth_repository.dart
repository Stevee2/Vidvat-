import 'package:firebase_auth/firebase_auth.dart' as fb;
import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import 'package:sign_in_with_apple/sign_in_with_apple.dart';

final firebaseAuthProvider = Provider<fb.FirebaseAuth>((ref) {
  return fb.FirebaseAuth.instance;
});

final authRepositoryProvider = Provider<AuthRepository>((ref) {
  return AuthRepository(ref.read(firebaseAuthProvider));
});

final authStateChangesProvider = StreamProvider<fb.User?>((ref) {
  return ref.watch(firebaseAuthProvider).authStateChanges();
});

final currentUserProvider = Provider<fb.User?>((ref) {
  return ref.watch(firebaseAuthProvider).currentUser;
});

class AuthRepository {
  AuthRepository(this._auth);
  final fb.FirebaseAuth _auth;

  Future<void> signOut() async {
    await _auth.signOut();
  }

  Future<fb.UserCredential> signInWithEmail(String email, String password) {
    return _auth.signInWithEmailAndPassword(email: email, password: password);
  }

  Future<fb.UserCredential> signUpWithEmail(String email, String password) {
    return _auth.createUserWithEmailAndPassword(email: email, password: password);
  }

  Future<fb.UserCredential> signInWithGoogle() async {
    final provider = fb.GoogleAuthProvider();
    if (kIsWeb) {
      return _auth.signInWithPopup(provider);
    }
    // On mobile platforms, this will trigger the native Google Sign-In flow configured via Firebase.
    return _auth.signInWithProvider(provider);
  }

  Future<fb.UserCredential> signInWithApple() async {
    if (kIsWeb) {
      final provider = fb.OAuthProvider('apple.com');
      return _auth.signInWithPopup(provider);
    }
    final appleCredential = await SignInWithApple.getAppleIDCredential(scopes: [
      AppleIDAuthorizationScopes.email,
      AppleIDAuthorizationScopes.fullName,
    ]);
    final oauthCredential = fb.OAuthProvider('apple.com').credential(
      idToken: appleCredential.identityToken,
      accessToken: appleCredential.authorizationCode,
    );
    return _auth.signInWithCredential(oauthCredential);
  }
}