"""
CodeAlpha - Task 1: Language Translation Tool
Flask backend that exposes a translation API using deep-translator
(a free wrapper around Google Translate - no API key required).
"""

from flask import Flask, render_template, request, jsonify
from deep_translator import GoogleTranslator
from deep_translator.exceptions import LanguageNotSupportedException

app = Flask(__name__)


@app.route("/")
def index():
    """Serve the main UI."""
    languages = GoogleTranslator().get_supported_languages(as_dict=True)
    # languages: {"english": "en", "french": "fr", ...}
    return render_template("index.html", languages=languages)


@app.route("/translate", methods=["POST"])
def translate():
    """
    Accepts JSON: { text, source, target }
    Returns JSON: { translated_text } or { error }
    """
    data = request.get_json(force=True)
    text = (data.get("text") or "").strip()
    source = data.get("source", "auto")
    target = data.get("target", "en")

    if not text:
        return jsonify({"error": "Please enter some text to translate."}), 400

    try:
        translated = GoogleTranslator(source=source, target=target).translate(text)
        return jsonify({"translated_text": translated})
    except LanguageNotSupportedException:
        return jsonify({"error": "One of the selected languages is not supported."}), 400
    except Exception as e:
        return jsonify({"error": f"Translation failed: {str(e)}"}), 500


if __name__ == "__main__":
    app.run(debug=True, port=5001)