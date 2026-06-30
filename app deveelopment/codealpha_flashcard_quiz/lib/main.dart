import 'dart:math' as math;
import 'package:flutter/material.dart';

void main() {
  runApp(MyApp());
}

// ---------------------------------------------------------------------------
// Palette & type — "study desk" theme
// ---------------------------------------------------------------------------
class AppColors {
  static const paper = Color(0xFFF7F3EC);
  static const paperCard = Color(0xFFFFFDF8);
  static const ink = Color(0xFF2B2520);
  static const inkFaint = Color(0xFF6F6555);
  static const accent = Color(0xFFC1623D); // clay/terracotta
  static const accentDark = Color(0xFFA34F2F);
  static const sage = Color(0xFF8A9A7E); // "revealed" state
  static const hairline = Color(0xFFD8D0C2);
}

class MyApp extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'Flashcards',
      theme: ThemeData(
        scaffoldBackgroundColor: AppColors.paper,
        fontFamily: 'Georgia', // serif fallback, see note below
        colorScheme: ColorScheme.fromSeed(
          seedColor: AppColors.accent,
          background: AppColors.paper,
        ),
        elevatedButtonTheme: ElevatedButtonThemeData(
          style: ElevatedButton.styleFrom(
            backgroundColor: AppColors.ink,
            foregroundColor: AppColors.paper,
            elevation: 0,
            padding: const EdgeInsets.symmetric(horizontal: 22, vertical: 14),
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(4),
            ),
            textStyle: const TextStyle(
              fontSize: 14,
              fontWeight: FontWeight.w600,
              letterSpacing: 0.4,
            ),
          ),
        ),
      ),
      home: FlashcardPage(),
    );
  }
}

class FlashcardPage extends StatefulWidget {
  @override
  State<FlashcardPage> createState() => _FlashcardPageState();
}

class _FlashcardPageState extends State<FlashcardPage>
    with SingleTickerProviderStateMixin {
  List<Map<String, String>> flashcards = [
    {"question": "What is Flutter?", "answer": "A UI toolkit by Google"},
    {"question": "What language does Flutter use?", "answer": "Dart"},
  ];

  int currentIndex = 0;
  bool showAnswer = false;

  late AnimationController _flipController;

  @override
  void initState() {
    super.initState();
    _flipController = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 420),
    );
  }

  @override
  void dispose() {
    _flipController.dispose();
    super.dispose();
  }

  void _toggleFlip() {
    setState(() {
      showAnswer = !showAnswer;
    });
    if (showAnswer) {
      _flipController.forward();
    } else {
      _flipController.reverse();
    }
  }

  void _resetFlip() {
    showAnswer = false;
    _flipController.value = 0;
  }

  // ---------------------------------------------------------------------
  // Dialogs — restyled as plain index-card forms
  // ---------------------------------------------------------------------
  void addCard() {
    final questionController = TextEditingController();
    final answerController = TextEditingController();
    _showCardDialog(
      title: "New card",
      questionController: questionController,
      answerController: answerController,
      confirmLabel: "Add card",
      onConfirm: () {
        if (questionController.text.trim().isNotEmpty &&
            answerController.text.trim().isNotEmpty) {
          setState(() {
            flashcards.add({
              "question": questionController.text.trim(),
              "answer": answerController.text.trim(),
            });
            currentIndex = flashcards.length - 1;
            _resetFlip();
          });
        }
        Navigator.pop(context);
      },
    );
  }

  void editCard() {
    final questionController = TextEditingController(
      text: flashcards[currentIndex]["question"],
    );
    final answerController = TextEditingController(
      text: flashcards[currentIndex]["answer"],
    );
    _showCardDialog(
      title: "Edit card",
      questionController: questionController,
      answerController: answerController,
      confirmLabel: "Save changes",
      onConfirm: () {
        setState(() {
          flashcards[currentIndex] = {
            "question": questionController.text.trim(),
            "answer": answerController.text.trim(),
          };
        });
        Navigator.pop(context);
      },
    );
  }

  void _showCardDialog({
    required String title,
    required TextEditingController questionController,
    required TextEditingController answerController,
    required String confirmLabel,
    required VoidCallback onConfirm,
  }) {
    showDialog(
      context: context,
      builder: (context) => Dialog(
        backgroundColor: AppColors.paperCard,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(6),
          side: const BorderSide(color: AppColors.hairline),
        ),
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                title.toUpperCase(),
                style: const TextStyle(
                  fontFamily: 'Georgia',
                  fontSize: 13,
                  fontWeight: FontWeight.bold,
                  letterSpacing: 1.4,
                  color: AppColors.inkFaint,
                ),
              ),
              const SizedBox(height: 18),
              _PaperTextField(
                controller: questionController,
                label: "Question",
                autofocus: true,
              ),
              const SizedBox(height: 14),
              _PaperTextField(controller: answerController, label: "Answer"),
              const SizedBox(height: 22),
              Row(
                mainAxisAlignment: MainAxisAlignment.end,
                children: [
                  TextButton(
                    onPressed: () => Navigator.pop(context),
                    style: TextButton.styleFrom(
                      foregroundColor: AppColors.inkFaint,
                    ),
                    child: const Text("Cancel"),
                  ),
                  const SizedBox(width: 8),
                  ElevatedButton(
                    onPressed: onConfirm,
                    child: Text(confirmLabel),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }

  void deleteCard() {
    if (flashcards.length == 1) return;
    setState(() {
      flashcards.removeAt(currentIndex);
      if (currentIndex >= flashcards.length) {
        currentIndex = flashcards.length - 1;
      }
      _resetFlip();
    });
  }

  void _goPrevious() {
    if (currentIndex > 0) {
      setState(() {
        currentIndex--;
        _resetFlip();
      });
    }
  }

  void _goNext() {
    if (currentIndex < flashcards.length - 1) {
      setState(() {
        currentIndex++;
        _resetFlip();
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final card = flashcards[currentIndex];

    return Scaffold(
      backgroundColor: AppColors.paper,
      body: SafeArea(
        child: Column(
          children: [
            _buildHeader(),
            Expanded(
              child: Center(
                child: Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 28),
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      GestureDetector(
                        onTap: _toggleFlip,
                        child: AnimatedBuilder(
                          animation: _flipController,
                          builder: (context, child) {
                            final angle = _flipController.value * math.pi;
                            final isBack = _flipController.value > 0.5;
                            return Transform(
                              alignment: Alignment.center,
                              transform: Matrix4.identity()
                                ..setEntry(3, 2, 0.0012)
                                ..rotateY(angle),
                              child: isBack
                                  ? Transform(
                                      alignment: Alignment.center,
                                      transform: Matrix4.identity()
                                        ..rotateY(math.pi),
                                      child: _IndexCard(
                                        text: card["answer"] ?? "",
                                        isAnswer: true,
                                      ),
                                    )
                                  : _IndexCard(
                                      text: card["question"] ?? "",
                                      isAnswer: false,
                                    ),
                            );
                          },
                        ),
                      ),
                      const SizedBox(height: 14),
                      Text(
                        showAnswer
                            ? "tap to see question"
                            : "tap to reveal answer",
                        style: const TextStyle(
                          fontSize: 12.5,
                          color: AppColors.inkFaint,
                          fontStyle: FontStyle.italic,
                        ),
                      ),
                      const SizedBox(height: 28),
                      _buildNavRow(),
                      const SizedBox(height: 18),
                      _buildActionRow(),
                    ],
                  ),
                ),
              ),
            ),
          ],
        ),
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: addCard,
        backgroundColor: AppColors.accent,
        elevation: 0,
        child: const Icon(Icons.add, color: Colors.white),
      ),
    );
  }

  Widget _buildHeader() {
    return Padding(
      padding: const EdgeInsets.fromLTRB(24, 16, 24, 4),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.end,
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          const Text(
            "Flashcards",
            style: TextStyle(
              fontFamily: 'Georgia',
              fontSize: 26,
              fontWeight: FontWeight.bold,
              color: AppColors.ink,
            ),
          ),
          Text(
            "${currentIndex + 1} of ${flashcards.length}",
            style: const TextStyle(
              fontSize: 13,
              color: AppColors.inkFaint,
              fontWeight: FontWeight.w600,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildNavRow() {
    return Row(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        _GhostIconButton(
          icon: Icons.arrow_back,
          onPressed: currentIndex > 0 ? _goPrevious : null,
        ),
        const SizedBox(width: 18),
        ...List.generate(flashcards.length, (i) {
          final active = i == currentIndex;
          return AnimatedContainer(
            duration: const Duration(milliseconds: 200),
            margin: const EdgeInsets.symmetric(horizontal: 3),
            width: active ? 18 : 6,
            height: 6,
            decoration: BoxDecoration(
              color: active ? AppColors.accent : AppColors.hairline,
              borderRadius: BorderRadius.circular(3),
            ),
          );
        }),
        const SizedBox(width: 18),
        _GhostIconButton(
          icon: Icons.arrow_forward,
          onPressed: currentIndex < flashcards.length - 1 ? _goNext : null,
        ),
      ],
    );
  }

  Widget _buildActionRow() {
    return Row(
      mainAxisAlignment: MainAxisAlignment.center,
      children: [
        TextButton.icon(
          onPressed: editCard,
          icon: const Icon(Icons.edit_outlined, size: 17),
          label: const Text("Edit"),
          style: TextButton.styleFrom(foregroundColor: AppColors.ink),
        ),
        const SizedBox(width: 12),
        TextButton.icon(
          onPressed: flashcards.length > 1 ? deleteCard : null,
          icon: const Icon(Icons.delete_outline, size: 17),
          label: const Text("Delete"),
          style: TextButton.styleFrom(
            foregroundColor: AppColors.accentDark,
            disabledForegroundColor: AppColors.hairline,
          ),
        ),
      ],
    );
  }
}

// ---------------------------------------------------------------------------
// Index card visual — the signature element
// ---------------------------------------------------------------------------
class _IndexCard extends StatelessWidget {
  final String text;
  final bool isAnswer;

  const _IndexCard({required this.text, required this.isAnswer});

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      constraints: const BoxConstraints(minHeight: 240),
      padding: const EdgeInsets.all(28),
      decoration: BoxDecoration(
        color: AppColors.paperCard,
        borderRadius: BorderRadius.circular(8),
        border: Border.all(
          color: isAnswer ? AppColors.sage : AppColors.hairline,
          width: isAnswer ? 1.4 : 1,
        ),
        boxShadow: [
          BoxShadow(
            color: AppColors.ink.withOpacity(0.08),
            blurRadius: 18,
            offset: const Offset(0, 8),
          ),
        ],
      ),
      child: Stack(
        children: [
          // faint ruled line, like a real index card
          Positioned(
            top: 38,
            left: 0,
            right: 0,
            child: Container(height: 1, color: AppColors.hairline),
          ),
          Center(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text(
                  isAnswer ? "ANSWER" : "QUESTION",
                  style: TextStyle(
                    fontSize: 11,
                    fontWeight: FontWeight.bold,
                    letterSpacing: 2,
                    color: isAnswer ? AppColors.sage : AppColors.accent,
                  ),
                ),
                const SizedBox(height: 16),
                Text(
                  text,
                  textAlign: TextAlign.center,
                  style: TextStyle(
                    fontFamily: 'Georgia',
                    fontSize: isAnswer ? 19 : 21,
                    fontWeight: isAnswer ? FontWeight.normal : FontWeight.bold,
                    color: AppColors.ink,
                    height: 1.4,
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _GhostIconButton extends StatelessWidget {
  final IconData icon;
  final VoidCallback? onPressed;

  const _GhostIconButton({required this.icon, required this.onPressed});

  @override
  Widget build(BuildContext context) {
    final enabled = onPressed != null;
    return InkWell(
      onTap: onPressed,
      borderRadius: BorderRadius.circular(20),
      child: Container(
        width: 40,
        height: 40,
        alignment: Alignment.center,
        decoration: BoxDecoration(
          shape: BoxShape.circle,
          border: Border.all(
            color: enabled ? AppColors.ink : AppColors.hairline,
          ),
        ),
        child: Icon(
          icon,
          size: 18,
          color: enabled ? AppColors.ink : AppColors.hairline,
        ),
      ),
    );
  }
}

class _PaperTextField extends StatelessWidget {
  final TextEditingController controller;
  final String label;
  final bool autofocus;

  const _PaperTextField({
    required this.controller,
    required this.label,
    this.autofocus = false,
  });

  @override
  Widget build(BuildContext context) {
    return TextField(
      controller: controller,
      autofocus: autofocus,
      style: const TextStyle(color: AppColors.ink, fontSize: 15),
      decoration: InputDecoration(
        labelText: label,
        labelStyle: const TextStyle(color: AppColors.inkFaint),
        filled: true,
        fillColor: AppColors.paper,
        contentPadding: const EdgeInsets.symmetric(
          horizontal: 14,
          vertical: 12,
        ),
        border: OutlineInputBorder(
          borderRadius: BorderRadius.circular(4),
          borderSide: const BorderSide(color: AppColors.hairline),
        ),
        enabledBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(4),
          borderSide: const BorderSide(color: AppColors.hairline),
        ),
        focusedBorder: OutlineInputBorder(
          borderRadius: BorderRadius.circular(4),
          borderSide: const BorderSide(color: AppColors.accent, width: 1.5),
        ),
      ),
    );
  }
}
