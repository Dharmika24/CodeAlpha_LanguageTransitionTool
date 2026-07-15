# Language Translation Tool

## Overview

The Language Translation Tool is a web application that enables users to translate text between multiple languages using the **deep-translator** library, which leverages Google Translate for accurate and reliable translations. The application is built with **Python (Flask)** as the backend and **HTML, CSS, and JavaScript** for the frontend, offering a simple, responsive, and user-friendly interface.

## Features

- Translate text between multiple languages
- Auto-detect the source language
- Accurate translations powered by Google Translate
- Copy translated text to the clipboard
- Swap source and target languages
- Clear input and output fields
- Responsive and intuitive user interface
- Error handling for invalid input and translation failures

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Python
- Flask

### Translation Library
- deep-translator (Google Translator)

## Project Structure

```
Language_Translation/
│
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    ├── script.js
    └── api.js
```

## Installation

1. Clone or download the repository.
2. Navigate to the project directory.
3. Create and activate a virtual environment.

**Windows**

```bash
python -m venv venv
venv\Scripts\activate
```

**macOS/Linux**

```bash
python3 -m venv venv
source venv/bin/activate
```

4. Install the required dependencies:

```bash
pip install -r requirements.txt
```

5. Run the application:

```bash
python app.py
```

6. Open your web browser and visit:

```
http://127.0.0.1:5000
```

## How to Use

1. Select the source language or choose **Auto Detect**.
2. Select the target language.
3. Enter the text you want to translate.
4. Click the **Translate** button.
5. View the translated output.
6. Use the **Copy** button to copy the translated text.
7. Click the **Swap** button to exchange the source and target languages.
8. Click the **Clear** button to reset the input and output fields.

## Supported Languages

- English
- Tamil
- Telugu
- Hindi
- Kannada
- Malayalam
- Bengali
- Gujarati
- Marathi
- Punjabi
- French
- German
- Spanish
- Italian
- Portuguese
- Russian
- Japanese
- Korean
- Chinese
- Arabic

## Future Enhancements

- Text-to-Speech functionality
- Speech-to-Text input
- Translation history
- Dark mode
- Download translated text
- Support for additional languages

## Conclusion

This project demonstrates the integration of a Flask backend with the **deep-translator** library to provide fast, accurate, and efficient multilingual text translation. Its clean interface, responsive design, and straightforward implementation make it an excellent beginner-friendly project for learning web development and API integration using Python and Flask.

## Author

Developed as part of the **CodeAlpha Python Programming Internship**.
