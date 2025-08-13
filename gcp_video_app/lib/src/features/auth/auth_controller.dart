import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:firebase_auth/firebase_auth.dart' as fb;

import 'auth_repository.dart';

final authControllerProvider = StateNotifierProvider<AuthController, AsyncValue<fb.User?>>((ref) {
  final repo = ref.watch(authRepositoryProvider);
  final user = ref.read(currentUserProvider);
  return AuthController(ref: ref, repository: repo, initialUser: user);
});

class AuthController extends StateNotifier<AsyncValue<fb.User?>> {
  AuthController({required this.ref, required this.repository, fb.User? initialUser})
      : super(AsyncData(initialUser));

  final Ref ref;
  final AuthRepository repository;

  Future<void> signInWithEmail(String email, String password) async {
    state = const AsyncLoading();
    state = await AsyncValue.guard(() async {
      final credential = await repository.signInWithEmail(email, password);
      return credential.user;
    });
  }

  Future<void> signUpWithEmail(String email, String password) async {
    state = const AsyncLoading();
    state = await AsyncValue.guard(() async {
      final credential = await repository.signUpWithEmail(email, password);
      return credential.user;
    });
  }

  Future<void> signInWithGoogle() async {
    state = const AsyncLoading();
    state = await AsyncValue.guard(() async {
      final credential = await repository.signInWithGoogle();
      return credential.user;
    });
  }

  Future<void> signInWithApple() async {
    state = const AsyncLoading();
    state = await AsyncValue.guard(() async {
      final credential = await repository.signInWithApple();
      return credential.user;
    });
  }

  Future<void> signOut() async {
    await repository.signOut();
    state = const AsyncData(null);
  }
}