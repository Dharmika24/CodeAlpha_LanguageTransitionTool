from flask import Flask, render_template, request, jsonify
from deep_translator import GoogleTranslator

app = Flask(__name__)


@app.route('/')
def index():
    return render_template('index.html')


@app.route('/translate', methods=['POST'])
def translate():
    try:
        data = request.get_json()

        text = data.get("text", "").strip()
        source_lang = data.get("source_lang", "auto")
        target_lang = data.get("target_lang", "en")

        # Validate input
        if not text:
            return jsonify({"error": "Please enter text to translate."}), 400

        # Google Translate using deep-translator
        translated_text = GoogleTranslator(
            source=source_lang,
            target=target_lang
        ).translate(text)

        return jsonify({
            "translated_text": translated_text
        })

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500


if __name__ == "__main__":
    app.run(debug=True)