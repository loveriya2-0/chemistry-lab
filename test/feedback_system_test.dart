import 'dart:convert';
import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:provider/provider.dart';
import 'package:http/http.dart' as http;
import 'package:http/testing.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:virtual_chemistry_lab/feedback/feedback_models.dart';
import 'package:virtual_chemistry_lab/feedback/feedback_service.dart';
import 'package:virtual_chemistry_lab/l10n/app_language.dart';
import 'package:virtual_chemistry_lab/l10n/app_strings.dart';
import 'package:virtual_chemistry_lab/l10n/feedback_copy.dart';
import 'package:virtual_chemistry_lab/screens/feedback_screen.dart';
import 'package:virtual_chemistry_lab/state/language_controller.dart';
import 'package:virtual_chemistry_lab/sync/remote_content.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test('feedback model maps UI categories and optional screenshot to API fields', () {
    final submission = FeedbackSubmission(
      kind: FeedbackKind.suggestion,
      rating: 4,
      message: 'Please add reaction examples.',
      installId: 'install-abcdef123456',
      screenshotBytes: Uint8List.fromList([1, 2, 3]),
      screenshotMimeType: 'image/png',
    );

    expect(submission.toJson(), {
      'kind': 'idea',
      'rating': 4,
      'message': 'Please add reaction examples.',
      'installId': 'install-abcdef123456',
      'screenshot': base64Encode([1, 2, 3]),
      'screenshotMimeType': 'image/png',
    });
    expect(FeedbackKind.values.map((kind) => kind.apiValue), ['bug', 'idea', 'content', 'other']);
  });

  test('feedback service posts to the configured public endpoint', () async {
    SharedPreferences.setMockInitialValues({});
    final prefs = await SharedPreferences.getInstance();
    http.Request? request;
    final service = FeedbackService(
      config: const RemoteContentConfig('https://api.test/'),
      client: MockClient((req) async {
        request = req;
        return http.Response('{"ok":true}', 201);
      }),
    );

    await service.submitFeedback(const FeedbackSubmission(
      kind: FeedbackKind.contentIssue,
      rating: 5,
      message: 'Correction to the chapter text.',
      installId: 'install-abcdef123456',
    ));

    expect(request!.url.path, '/api/v1/public/feedback');
    expect(jsonDecode(request!.body), containsPair('kind', 'content'));
    expect(jsonDecode(request!.body), containsPair('rating', 5));
    expect(prefs.getKeys(), isEmpty);
  });

  test('feedback service distinguishes missing server and rejected submissions', () async {
    final noServer = FeedbackService(config: const RemoteContentConfig(''));
    expect(
      () => noServer.submitFeedback(const FeedbackSubmission(kind: FeedbackKind.bug, rating: 1, message: 'A detailed issue.')),
      throwsA(isA<FeedbackSubmissionException>().having((e) => e.failure, 'failure', FeedbackFailure.notConfigured)),
    );

    final rejected = FeedbackService(
      config: const RemoteContentConfig('https://api.test'),
      client: MockClient((_) async => http.Response('{"error":"bad request"}', 400)),
    );
    expect(
      () => rejected.submitFeedback(const FeedbackSubmission(kind: FeedbackKind.bug, rating: 1, message: 'A detailed issue.')),
      throwsA(isA<FeedbackSubmissionException>().having((e) => e.failure, 'failure', FeedbackFailure.rejected)),
    );
  });

  testWidgets('feedback form prevents blank or unstarred submissions and shows category options', (tester) async {
    tester.view.physicalSize = const Size(800, 1600);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);
    SharedPreferences.setMockInitialValues({'app_language': 'en'});
    final prefs = await SharedPreferences.getInstance();
    final language = LanguageController(prefs);
    var submissions = 0;
    final service = FeedbackService(
      config: const RemoteContentConfig('https://api.test'),
      client: MockClient((_) async {
        submissions++;
        return http.Response('{"ok":true}', 201);
      }),
    );

    await tester.pumpWidget(
      MaterialApp(
        home: ProviderHost(prefs: prefs, language: language, child: FeedbackScreen(service: service)),
      ),
    );

    expect(find.text('Bug Report'), findsOneWidget);
    expect(find.text('Suggestion'), findsOneWidget);
    expect(find.text('Content Issue'), findsOneWidget);
    expect(find.text('General Feedback'), findsOneWidget);
    Future<void> reveal(Finder finder) async {
      for (var i = 0; i < 5 && finder.evaluate().isEmpty; i++) {
        await tester.drag(find.byType(ListView).first, const Offset(0, -500));
        await tester.pumpAndSettle();
      }
      if (finder.evaluate().isNotEmpty) await tester.ensureVisible(finder);
      await tester.pumpAndSettle();
    }

    final submitButton = find.text('Submit feedback');
    await reveal(submitButton);
    await tester.tap(submitButton);
    await tester.pumpAndSettle();
    expect(find.text('Please enter your feedback'), findsOneWidget);
    expect(submissions, 0);

    final messageField = find.byType(TextFormField);
    await reveal(messageField);
    await tester.enterText(messageField, 'This is detailed feedback.');
    await reveal(submitButton);
    await tester.tap(submitButton);
    await tester.pumpAndSettle();
    expect(find.text('Please select a star rating'), findsOneWidget);
    expect(submissions, 0);

    final fiveStar = find.byTooltip('5 / 5');
    await reveal(fiveStar);
    await tester.tap(fiveStar);
    await reveal(submitButton);
    await tester.tap(submitButton);
    await tester.pump();
    await tester.pump(const Duration(milliseconds: 500));
    expect(find.text('Thank you!'), findsOneWidget);
    expect(submissions, 1);
  });

  testWidgets('feedback copy and category labels are localized in Hindi', (tester) async {
    expect(FeedbackCopy.of(AppLanguage.hi).title, 'प्रतिक्रिया और सुझाव');
    expect(FeedbackKind.suggestion.label(AppStrings.of(AppLanguage.hi)), 'सुझाव');
  });
}

class ProviderHost extends StatelessWidget {
  const ProviderHost({required this.prefs, required this.language, required this.child, super.key});

  final SharedPreferences prefs;
  final LanguageController language;
  final Widget child;

  @override
  Widget build(BuildContext context) => MultiProvider(
        providers: [
          Provider<SharedPreferences>.value(value: prefs),
          ChangeNotifierProvider<LanguageController>.value(value: language),
        ],
        child: child,
      );
}
