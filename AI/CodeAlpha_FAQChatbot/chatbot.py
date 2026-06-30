"""
CodeAlpha - Task 2: FAQ Chatbot
Matching engine: preprocesses text with NLTK (tokenize, lowercase, remove
stopwords, lemmatize) then matches user queries to the closest FAQ using
TF-IDF vectorization + cosine similarity.
"""

import json
import re
import string

import nltk
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer
from nltk.tokenize import word_tokenize
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


def _ensure_nltk_data():
    """Download required NLTK corpora if not already present."""
    resources = ["punkt", "punkt_tab", "stopwords", "wordnet", "omw-1.4"]
    for name in resources:
        try:
            nltk.download(name, quiet=True)
        except Exception:
            pass


_ensure_nltk_data()

_lemmatizer = WordNetLemmatizer()
_stop_words = set(stopwords.words("english"))


def preprocess(text: str) -> str:
    """Clean, tokenize, remove stopwords/punctuation, and lemmatize text."""
    text = text.lower()
    text = re.sub(r"[^\w\s]", " ", text)  # strip punctuation
    tokens = word_tokenize(text)
    tokens = [
        _lemmatizer.lemmatize(tok)
        for tok in tokens
        if tok not in _stop_words and tok not in string.punctuation and tok.strip()
    ]
    return " ".join(tokens)


class FAQChatbot:
    def __init__(self, faq_path: str, similarity_threshold: float = 0.25):
        with open(faq_path, "r", encoding="utf-8") as f:
            self.faqs = json.load(f)

        self.questions = [item["question"] for item in self.faqs]
        self.answers = [item["answer"] for item in self.faqs]
        self.threshold = similarity_threshold

        self.processed_questions = [preprocess(q) for q in self.questions]

        self.vectorizer = TfidfVectorizer()
        self.tfidf_matrix = self.vectorizer.fit_transform(self.processed_questions)

    def get_response(self, user_query: str):
        """
        Returns a dict: { answer, matched_question, confidence }
        If no FAQ is similar enough, returns a fallback message.
        """
        if not user_query or not user_query.strip():
            return {
                "answer": "Please type a question so I can help you.",
                "matched_question": None,
                "confidence": 0.0,
            }

        processed_query = preprocess(user_query)
        query_vec = self.vectorizer.transform([processed_query])

        similarities = cosine_similarity(query_vec, self.tfidf_matrix)[0]
        best_idx = similarities.argmax()
        best_score = float(similarities[best_idx])

        if best_score < self.threshold:
            return {
                "answer": (
                    "I'm not sure I understand. Could you rephrase your question? "
                    "You can also reach CodeAlpha support via WhatsApp at +91 9336576683 "
                    "or email services@codealpha.tech."
                ),
                "matched_question": None,
                "confidence": round(best_score, 3),
            }

        return {
            "answer": self.answers[best_idx],
            "matched_question": self.questions[best_idx],
            "confidence": round(best_score, 3),
        }