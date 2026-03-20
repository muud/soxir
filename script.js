const startDemoBtn = document.getElementById('startDemoBtn');
const resetDemoBtn = document.getElementById('resetDemoBtn');
const transcriptText = document.getElementById('transcriptText');
const signTranslation = document.getElementById('signTranslation');

startDemoBtn.addEventListener('click', () => {
    transcriptText.textContent = "Listening... (Demo)";
    signTranslation.textContent = "Translating...";
    setTimeout(() => {
        transcriptText.textContent = "Hello, how are you?";
        signTranslation.textContent = "🤟👋 (Somali Sign Language: Hello)";
    }, 2000);
});

resetDemoBtn.addEventListener('click', () => {
    transcriptText.textContent = "Click 'Start Demo' to begin";
    signTranslation.textContent = "Translation will appear here";
});

const phraseButtons = document.querySelectorAll('.phrase');
phraseButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const phrase = btn.textContent;
        transcriptText.textContent = phrase;
        signTranslation.textContent = `🤟 (Translating: "${phrase}" to SSL)`;
    });
});

const skinTones = document.querySelectorAll('.tone');
skinTones.forEach(tone => {
    tone.addEventListener('click', () => {
        alert(`Skin tone changed to ${tone.className.split(' ')[1]}`);
    });
});

const clothingOptions = document.querySelectorAll('.clothing-option');
clothingOptions.forEach(opt => {
    opt.addEventListener('click', () => {
        alert(`Clothing style set to ${opt.textContent}`);
    });
});