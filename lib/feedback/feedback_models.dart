import 'dart:convert';
import 'dart:typed_data';

import '../l10n/app_strings.dart';

enum FeedbackKind {
  bug('bug'),
  suggestion('idea'),
  contentIssue('content'),
  general('other');

  const FeedbackKind(this.apiValue);
  final String apiValue;

  String label(AppStrings strings) => switch (this) {
        FeedbackKind.bug => strings.feedbackBugReport,
        FeedbackKind.suggestion => strings.feedbackSuggestion,
        FeedbackKind.contentIssue => strings.feedbackContentIssue,
        FeedbackKind.general => strings.feedbackGeneral,
      };
}

/// Submission contract for POST /api/v1/public/feedback.
class FeedbackSubmission {
  const FeedbackSubmission({
    required this.kind,
    required this.rating,
    required this.message,
    this.installId,
    this.screenshotBytes,
    this.screenshotMimeType,
  });

  final FeedbackKind kind;
  final int rating;
  final String message;
  final String? installId;
  final Uint8List? screenshotBytes;
  final String? screenshotMimeType;

  Map<String, Object?> toJson() => {
        'kind': kind.apiValue,
        'rating': rating,
        'message': message,
        if (installId != null) 'installId': installId,
        if (screenshotBytes != null) 'screenshot': base64Encode(screenshotBytes!),
        if (screenshotMimeType != null) 'screenshotMimeType': screenshotMimeType,
      };
}
