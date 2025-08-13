import 'dart:io' show Platform;

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import 'auth_controller.dart';

class SignInScreen extends ConsumerStatefulWidget {
  const SignInScreen({super.key});

  @override
  ConsumerState<SignInScreen> createState() => _SignInScreenState();
}

class _SignInScreenState extends ConsumerState<SignInScreen> {
  final TextEditingController _emailController = TextEditingController();
  final TextEditingController _passwordController = TextEditingController();
  bool _isRegister = false;

  @override
  Widget build(BuildContext context) {
    final authState = ref.watch(authControllerProvider);
    ref.listen(authControllerProvider, (prev, next) {
      final user = next.value;
      if (user != null && mounted) {
        context.go('/home');
      }
      if (next.hasError) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Auth error: ${next.error}')),
        );
      }
    });

    return Scaffold(
      appBar: AppBar(title: const Text('Sign in')),
      body: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            TextField(
              controller: _emailController,
              decoration: const InputDecoration(labelText: 'Email'),
              keyboardType: TextInputType.emailAddress,
            ),
            const SizedBox(height: 12),
            TextField(
              controller: _passwordController,
              decoration: const InputDecoration(labelText: 'Password'),
              obscureText: true,
            ),
            const SizedBox(height: 16),
            FilledButton(
              onPressed: authState.isLoading
                  ? null
                  : () {
                      final email = _emailController.text.trim();
                      final password = _passwordController.text;
                      if (_isRegister) {
                        ref.read(authControllerProvider.notifier).signUpWithEmail(email, password);
                      } else {
                        ref.read(authControllerProvider.notifier).signInWithEmail(email, password);
                      }
                    },
              child: Text(_isRegister ? 'Create account' : 'Sign in'),
            ),
            TextButton(
              onPressed: () => setState(() => _isRegister = !_isRegister),
              child: Text(_isRegister ? 'Already have an account? Sign in' : 'No account? Create one'),
            ),
            const Divider(height: 32),
            FilledButton.icon(
              onPressed: authState.isLoading ? null : () => ref.read(authControllerProvider.notifier).signInWithGoogle(),
              icon: const Icon(Icons.g_mobiledata),
              label: const Text('Sign in with Google'),
            ),
            if (!Platform.isAndroid)
              FilledButton.icon(
                onPressed: authState.isLoading ? null : () => ref.read(authControllerProvider.notifier).signInWithApple(),
                icon: const Icon(Icons.apple),
                label: const Text('Sign in with Apple'),
              ),
          ],
        ),
      ),
    );
  }
}