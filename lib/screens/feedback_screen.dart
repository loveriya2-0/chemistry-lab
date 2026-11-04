import 'dart:typed_data';

import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

import '../core/theme.dart';
import '../feedback/feedback_models.dart';
import '../feedback/feedback_service.dart';
import '../l10n/feedback_copy.dart';
import '../state/language_controller.dart';
import '../sync/remote_content.dart';

/// Student feedback submission screen with rating, categories, and screenshot.
class FeedbackScreen extends StatefulWidget {
  const FeedbackScreen({super.key, this.service});

  final FeedbackService? service;

  @override
  State<FeedbackScreen> createState() => _FeedbackScreenState();
}

class _FeedbackScreenState extends State<FeedbackScreen> {
  static const _maxScreenshotBytes = 900 * 1024;

  final _formKey = GlobalKey<FormState>();
  final _messageController = TextEditingController();
  final _picker = ImagePicker();

  int _rating = 0;
  FeedbackKind _selectedKind = FeedbackKind.general;
  Uint8List? _screenshotBytes;
  String? _screenshotMimeType;
  bool _isSubmitting = false;

  @override
  void dispose() {
    _messageController.dispose();
    super.dispose();
  }

  Future<void> _pickScreenshot(FeedbackCopy copy) async {
    try {
      final image = await _picker.pickImage(
        source: ImageSource.gallery,
        maxWidth: 1600,
        maxHeight: 1600,
        imageQuality: 75,
      );
      if (image == null) return;

      final bytes = await image.readAsBytes();
      if (bytes.length > _maxScreenshotBytes) {
        if (mounted) _showMessage(copy.imageTooLarge);
        return;
      }

      final mime = switch (image.mimeType) {
        'image/png' => 'image/png',
        'image/webp' => 'image/webp',
        'image/jpeg' => 'image/jpeg',
        _ when image.name.toLowerCase().endsWith('.png') => 'image/png',
        _ when image.name.toLowerCase().endsWith('.webp') => 'image/webp',
        _ when image.name.toLowerCase().endsWith('.jpg') || image.name.toLowerCase().endsWith('.jpeg') => 'image/jpeg',
        _ => null,
      };
      if (mime == null) {
        if (mounted) _showMessage(copy.unsupportedImage);
        return;
      }

      setState(() {
        _screenshotBytes = bytes;
        _screenshotMimeType = mime;
      });
    } catch (_) {
      if (mounted) _showMessage(copy.connectionError);
    }
  }

  Future<void> _submitFeedback(FeedbackCopy copy) async {
    if (!_formKey.currentState!.validate()) return;
    if (_rating == 0) {
      _showMessage(copy.ratingRequired);
      return;
    }

    setState(() => _isSubmitting = true);
    try {
      final prefs = context.read<SharedPreferences>();
      final service = widget.service ?? FeedbackService(config: RemoteContentConfig.fromEnvironment());
      await service.submitFeedback(FeedbackSubmission(
        kind: _selectedKind,
        rating: _rating,
        message: _messageController.text.trim(),
        installId: prefs.getString('install_id'),
        screenshotBytes: _screenshotBytes,
        screenshotMimeType: _screenshotMimeType,
      ));

      if (!mounted) return;
      await showDialog<void>(
        context: context,
        builder: (dialogContext) => AlertDialog(
          icon: const Icon(Icons.check_circle_rounded, color: LabColors.success, size: 56),
          title: Text(copy.thankYou),
          content: Text(copy.success, textAlign: TextAlign.center),
          actions: [
            TextButton(
              onPressed: () {
                Navigator.of(dialogContext).pop();
                Navigator.of(context).pop();
              },
              child: Text(copy.done),
            ),
          ],
        ),
      );
    } on FeedbackSubmissionException catch (error) {
      if (!mounted) return;
      _showMessage(switch (error.failure) {
        FeedbackFailure.notConfigured => copy.unavailable,
        FeedbackFailure.rejected => copy.submitFailed,
        FeedbackFailure.connection => copy.connectionError,
      });
    } catch (_) {
      if (mounted) _showMessage(copy.submitFailed);
    } finally {
      if (mounted) setState(() => _isSubmitting = false);
    }
  }

  void _showMessage(String message) {
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(message)));
  }

  @override
  Widget build(BuildContext context) {
    final copy = FeedbackCopy.of(context.watch<LanguageController>().language);

    return Scaffold(
      appBar: AppBar(title: Text(copy.title), centerTitle: true),
      body: Form(
        key: _formKey,
        child: ListView(
          padding: const EdgeInsets.all(20),
          children: [
            const Icon(Icons.feedback_rounded, size: 56, color: LabColors.primary),
            const SizedBox(height: 14),
            Text(copy.shareExperience, style: AppText.display(24), textAlign: TextAlign.center),
            const SizedBox(height: 8),
            Text(copy.intro, style: const TextStyle(color: LabColors.muted), textAlign: TextAlign.center),
            const SizedBox(height: 28),
            Card(
              child: Padding(
                padding: const EdgeInsets.all(18),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(copy.ratingPrompt, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
                    const SizedBox(height: 12),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: List.generate(5, (index) {
                        final star = index + 1;
                        return IconButton(
                          tooltip: '$star / 5',
                          icon: Icon(star <= _rating ? Icons.star_rounded : Icons.star_outline_rounded,
                              size: 40, color: star <= _rating ? LabColors.warning : Colors.grey),
                          onPressed: () => setState(() => _rating = star),
                        );
                      }),
                    ),
                    if (_rating > 0)
                      Center(
                        child: Text(
                          _rating >= 4 ? copy.great : _rating == 3 ? copy.good : copy.needsImprovement,
                          style: const TextStyle(fontSize: 14, color: LabColors.muted),
                        ),
                      ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 14),
            Card(
              child: Padding(
                padding: const EdgeInsets.all(18),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(copy.category, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
                    const SizedBox(height: 8),
                    RadioGroup<FeedbackKind>(
                      groupValue: _selectedKind,
                      onChanged: (value) {
                        if (value != null) setState(() => _selectedKind = value);
                      },
                      child: Column(
                        children: [
                          for (final kind in FeedbackKind.values)
                            RadioListTile<FeedbackKind>(
                              title: Text(kind.label(copy.strings)),
                              value: kind,
                              contentPadding: EdgeInsets.zero,
                            ),
                        ],
                      ),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 14),
            Card(
              child: Padding(
                padding: const EdgeInsets.all(18),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(copy.details, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
                    const SizedBox(height: 10),
                    TextFormField(
                      controller: _messageController,
                      maxLines: 6,
                      maxLength: 4000,
                      decoration: InputDecoration(hintText: copy.messageHint, border: const OutlineInputBorder(), filled: true),
                      validator: (value) {
                        final message = value?.trim() ?? '';
                        if (message.isEmpty) return copy.messageRequired;
                        if (message.length < 10) return copy.messageTooShort;
                        return null;
                      },
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 14),
            Card(
              child: Padding(
                padding: const EdgeInsets.all(18),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(copy.screenshotOptional, style: const TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
                    const SizedBox(height: 6),
                    Text(copy.screenshotHint, style: const TextStyle(fontSize: 12, color: LabColors.muted)),
                    const SizedBox(height: 12),
                    if (_screenshotBytes case final bytes?) ...[
                      Row(
                        children: [
                          const Icon(Icons.check_circle, color: LabColors.success, size: 20),
                          const SizedBox(width: 8),
                          Expanded(child: Text(copy.screenshotAttached)),
                          TextButton(
                            onPressed: () => setState(() {
                              _screenshotBytes = null;
                              _screenshotMimeType = null;
                            }),
                            child: Text(copy.removeScreenshot),
                          ),
                        ],
                      ),
                      const SizedBox(height: 8),
                      ClipRRect(
                        borderRadius: BorderRadius.circular(10),
                        child: Image.memory(bytes, height: 170, width: double.infinity, fit: BoxFit.cover),
                      ),
                    ] else
                      OutlinedButton.icon(
                        onPressed: () => _pickScreenshot(copy),
                        icon: const Icon(Icons.image_outlined),
                        label: Text(copy.chooseScreenshot),
                      ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 22),
            FilledButton(
              onPressed: _isSubmitting ? null : () => _submitFeedback(copy),
              style: FilledButton.styleFrom(minimumSize: const Size.fromHeight(54), backgroundColor: LabColors.primary),
              child: _isSubmitting
                  ? const SizedBox(height: 20, width: 20, child: CircularProgressIndicator(strokeWidth: 2, color: Colors.white))
                  : Text(copy.submit, style: const TextStyle(fontSize: 16)),
            ),
            const SizedBox(height: 14),
            Text(copy.thanksNote, style: const TextStyle(fontSize: 12, color: LabColors.muted), textAlign: TextAlign.center),
          ],
        ),
      ),
    );
  }
}
