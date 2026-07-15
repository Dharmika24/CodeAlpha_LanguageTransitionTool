// static/api.js
// This file handles all communication with the Flask backend

/**
 * Send text to the Flask backend for translation
 * @param {string} text - The text to translate
 * @param {string} sourceLang - Source language code
 * @param {string} targetLang - Target language code
 * @returns {Promise} - Promise that resolves with translation data
 */
async function translateText(text, sourceLang, targetLang) {
    try {
        // Make a POST request to the Flask backend
        const response = await fetch('/translate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: text,
                source_lang: sourceLang,
                target_lang: targetLang
            })
        });
        
        // Parse the JSON response
        const data = await response.json();
        
        // Check if the request was successful
        if (!response.ok) {
            throw new Error(data.error || 'Translation failed');
        }
        
        // Return the translated text
        return data;
        
    } catch (error) {
        // Throw any errors to be handled by the caller
        throw error;
    }
}