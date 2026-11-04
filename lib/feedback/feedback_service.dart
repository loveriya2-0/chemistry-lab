import 'dart:convert';

import 'package:http/http.dart' as http;

import '../sync/remote_content.dart';
import 'feedback_models.dart';

enum FeedbackFailure { notConfigured, rejected, connection }

class FeedbackSubmissionException implements Exception {
  const FeedbackSubmissionException(this.failure);

  final FeedbackFailure failure;
}

/// Sends student feedback to the existing public Lab Console endpoint.
class FeedbackService {
  FeedbackService({required this.config, http.Client? client}) : _client = client ?? http.Client();

  final RemoteContentConfig config;
  final http.Client _client;

  Future<void> submitFeedback(FeedbackSubmission feedback) async {
    if (!config.enabled) throw const FeedbackSubmissionException(FeedbackFailure.notConfigured);

    try {
      final response = await _client
          .post(
            config.uri('feedback'),
            headers: {'content-type': 'application/json'},
            body: jsonEncode(feedback.toJson()),
          )
          .timeout(const Duration(seconds: 15));
      if (response.statusCode == 200 || response.statusCode == 201) return;
      throw const FeedbackSubmissionException(FeedbackFailure.rejected);
    } on FeedbackSubmissionException {
      rethrow;
    } catch (_) {
      throw const FeedbackSubmissionException(FeedbackFailure.connection);
    }
  }
}
