import 'app_language.dart';
import 'app_strings.dart';

/// Copy used by the student feedback flow in both supported app languages.
class FeedbackCopy {
  const FeedbackCopy(this.strings);

  factory FeedbackCopy.of(AppLanguage language) => FeedbackCopy(AppStrings.of(language));

  final AppStrings strings;

  String get title => strings.feedbackTitle;
  String get homeTitle => strings.feedbackHomeTitle;
  String get homeHint => strings.feedbackHomeHint;
  String get shareExperience => strings.feedbackShareExperience;
  String get intro => strings.feedbackIntro;
  String get ratingPrompt => strings.feedbackRatingPrompt;
  String get category => strings.feedbackCategory;
  String get details => strings.feedbackDetails;
  String get messageHint => strings.feedbackMessageHint;
  String get messageRequired => strings.feedbackMessageRequired;
  String get messageTooShort => strings.feedbackMessageMinLength;
  String get screenshotOptional => strings.feedbackScreenshotOptional;
  String get screenshotHint => strings.feedbackScreenshotHint;
  String get chooseScreenshot => strings.feedbackChooseScreenshot;
  String get removeScreenshot => strings.feedbackRemoveScreenshot;
  String get screenshotAttached => strings.feedbackScreenshotAttached;
  String get imageTooLarge => strings.feedbackImageTooLarge;
  String get unsupportedImage => strings.feedbackUnsupportedImage;
  String get submit => strings.feedbackSubmit;
  String get thankYou => strings.feedbackThankYou;
  String get success => strings.feedbackSuccess;
  String get done => strings.feedbackDone;
  String get ratingRequired => strings.feedbackRatingRequired;
  String get submitFailed => strings.feedbackSubmitFailed;
  String get unavailable => strings.feedbackUnavailable;
  String get connectionError => strings.feedbackConnectionError;
  String get great => strings.feedbackGreat;
  String get good => strings.feedbackGood;
  String get needsImprovement => strings.feedbackNeedsImprovement;
  String get thanksNote => strings.feedbackThanksNote;
  String get bug => strings.feedbackBugReport;
  String get suggestion => strings.feedbackSuggestion;
  String get contentIssue => strings.feedbackContentIssue;
  String get general => strings.feedbackGeneral;
}
