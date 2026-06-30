"""
CodeAlpha - Task 2: FAQ Chatbot
Flask app exposing a simple chat UI and a /chat API endpoint.
"""

import os

from flask import Flask, render_template, request, jsonify

from chatbot import FAQChatbot

app = Flask(__name__)

FAQ_PATH = os.path.join(os.path.dirname(__file__), "faqs.json")
bot = FAQChatbot(FAQ_PATH, similarity_threshold=0.2)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json(force=True)
    user_message = (data.get("message") or "").strip()

    result = bot.get_response(user_message)
    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True, port=5002)
    