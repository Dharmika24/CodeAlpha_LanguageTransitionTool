// static/script.js
// This file handles all UI interactions and events

// Wait for the HTML to load completely
document.addEventListener('DOMContentLoaded', function() {
    
    // Get references to all HTML elements we need
    const inputText = document.getElementById('input-text');
    const outputText = document.getElementById('output-text');
    const sourceLang = document.getElementById('source-lang');
    const targetLang = document.getElementById('target-lang');
    const translateBtn = document.getElementById('translate-btn');
    const clearBtn = document.getElementById('clear-btn');
    const copyBtn = document.getElementById('copy-btn');
    const swapBtn = document.getElementById('swap-btn');
    const loading = document.getElementById('loading');
    const errorMessage = document.getElementById('error-message');
    
    /**
     * Show the loading indicator
     */
    function showLoading() {
        loading.classList.remove('hidden');
    }
    
    /**
     * Hide the loading indicator
     */
    function hideLoading() {
        loading.classList.add('hidden');
    }
    
    /**
     * Show an error message to the user
     * @param {string} message - The error message to display
     */
    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.remove('hidden');
        // Auto-hide error after 5 seconds
        setTimeout(() => {
            errorMessage.classList.add('hidden');
        }, 5000);
    }
    
    /**
     * Hide the error message
     */
    function hideError() {
        errorMessage.classList.add('hidden');
    }
    
    /**
     * Handle the translate button click
     */
    async function handleTranslate() {
        // Get the text to translate
        const text = inputText.value.trim();
        
        // Validate that there is text to translate
        if (!text) {
            showError('Please enter some text to translate');
            return;
        }
        
        // Get selected languages
        const source = sourceLang.value;
        const target = targetLang.value;
        
        // Hide any previous errors
        hideError();
        
        // Show loading indicator
        showLoading();
        
        try {
            // Call the API function to translate
            const result = await translateText(text, source, target);
            
            // Display the translated text
            outputText.value = result.translated_text;
            
        } catch (error) {
            // Show error message to user
            showError(error.message || 'An error occurred during translation');
        } finally {
            // Always hide loading when done
            hideLoading();
        }
    }
    
    /**
     * Clear all input and output fields
     */
    function handleClear() {
        inputText.value = '';
        outputText.value = '';
        hideError();
    }
    
    /**
     * Copy the translated text to clipboard
     */
    function handleCopy() {
        // Get the translated text
        const text = outputText.value;
        
        // Check if there is text to copy
        if (!text) {
            showError('Nothing to copy');
            return;
        }
        
        // Use the modern clipboard API
        navigator.clipboard.writeText(text).then(() => {
            // Show success feedback
            copyBtn.textContent = 'Copied!';
            setTimeout(() => {
                copyBtn.textContent = 'Copy';
            }, 2000);
        }).catch(() => {
            showError('Failed to copy text');
        });
    }
    
    /**
     * Swap source and target languages
     */
    function handleSwap() {
        // Get current values
        const sourceValue = sourceLang.value;
        const targetValue = targetLang.value;
        
        // Swap the values
        sourceLang.value = targetValue;
        targetLang.value = sourceValue;
        
        // Also swap the text if there is translated text
        if (outputText.value) {
            const tempText = inputText.value;
            inputText.value = outputText.value;
            outputText.value = tempText;
        }
    }
    
    // Add event listeners to buttons
    translateBtn.addEventListener('click', handleTranslate);
    clearBtn.addEventListener('click', handleClear);
    copyBtn.addEventListener('click', handleCopy);
    swapBtn.addEventListener('click', handleSwap);
    
    // Allow pressing Enter to translate (but not in textarea)
    inputText.addEventListener('keydown', function(event) {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            handleTranslate();
        }
    });
});