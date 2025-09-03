let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    if (n > slides.length) {
        slideIndex = 1;
    }
    if (n < 1) {
        slideIndex = slides.length;
    }
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slides[slideIndex - 1].style.display = "block";
}

const secretBox = document.getElementById('secret-box');
const flyingWordsContainer = document.getElementById('flying-words-container');
const gamePrompt = document.getElementById('game-prompt');
const dingSound = document.getElementById('ding-sound');
const buzzSound = document.getElementById('buzz-sound');

const signals = {
    'presentContinuous': ['now', 'at the moment', 'Look!', 'Listen!', 'right now', 'at present', 'this evening', 'today', 'currently', 'just now'],
    'future': ['next Monday', 'next month', 'next summer', 'tomorrow', 'in the future', 'soon', 'in 2030', 'later', 'next week', 'tonight'],
    'past': ['ago', 'last year', 'last week', 'yesterday', 'in 1999', 'the other day', 'long ago', 'in the past', 'last night', 'once upon a time'],
    'presentSimple': ['usually', 'Sundays', 'Mondays', 'often', 'every day', 'seldom', 'always', 'rarely', 'sometimes', 'generally']
};

const verbs = {
    'presentContinuous': ['is taking', 'are running', 'is reading', 'am typing', 'is walking', 'are playing'],
    'past': ['took', 'ran', 'read', 'typed', 'walked', 'played', 'wrote', 'ate', 'saw', 'slept'],
    'presentSimple': ['skips', 'writes', 'eats', 'sees', 'sleeps', 'walks', 'plays', 'runs', 'takes'],
    'future': ['will go', 'will read', 'will write', 'will eat', 'will see', 'will sleep']
};

let currentTaskIndex = 0;
const signalTasks = [
    { type: 'presentContinuous', prompt: 'Task 1: Click on a word that tells us something is happening NOW!' },
    { type: 'future', prompt: 'Task 2: Click on a word that tells us about the FUTURE!' },
    { type: 'past', prompt: 'Task 3: Click on a word that tells us about the PAST!' },
    { type: 'presentSimple', prompt: 'Task 4: Click on a word that tells us about a HABIT!' },
    { type: 'presentContinuous', prompt: 'Task 5: Another NOW word!' },
    { type: 'future', prompt: 'Task 6: Another FUTURE word!' },
    { type: 'past', prompt: 'Task 7: Another PAST word!' },
    { type: 'presentSimple', prompt: 'Task 8: Another HABIT word!' },
    { type: 'presentContinuous', prompt: 'Task 9: One more NOW word!' },
    { type: 'future', prompt: 'Task 10: One more FUTURE word!' },
    { type: 'past', prompt: 'Task 11: One more PAST word!' },
    { type: 'presentSimple', prompt: 'Task 12: One more HABIT word!' },
    { type: 'presentContinuous', prompt: 'Task 13: Find a final NOW word!' },
    { type: 'future', prompt: 'Task 14: Find a final FUTURE word!' },
    { type: 'past', prompt: 'Task 15: Find a final PAST word!' }
];

const verbTasks = [
    { type: 'presentContinuous', prompt: 'Final Challenge 1: Click on a verb happening NOW!' },
    { type: 'past', prompt: 'Final Challenge 2: Click on a verb in the PAST!' },
    { type: 'presentSimple', prompt: 'Final Challenge 3: Click on a verb that is a HABIT!' },
    { type: 'future', prompt: 'Final Challenge 4: Click on a verb that will happen in the FUTURE!' },
    { type: 'presentContinuous', prompt: 'Final Challenge 5: Find another NOW verb!' },
    { type: 'past', prompt: 'Final Challenge 6: Find another PAST verb!' },
    { type: 'presentSimple', prompt: 'Final Challenge 7: Find another HABIT verb!' },
    { type: 'future', prompt: 'Final Challenge 8: Find another FUTURE verb!' },
    { type: 'presentContinuous', prompt: 'Final Challenge 9: Last NOW verb!' },
    { type: 'past', prompt: 'Final Challenge 10: Last PAST verb!' }
];

let currentTaskSet = 'signals';

secretBox.addEventListener('click', startGame);

function startGame() {
    secretBox.style.display = 'none';
    startTask();
}

function startTask() {
    if (currentTaskSet === 'signals') {
        if (currentTaskIndex >= signalTasks.length) {
            gamePrompt.textContent = 'Awesome! Now for the final challenge!';
            currentTaskSet = 'verbs';
            currentTaskIndex = 0;
            setTimeout(startTask, 2000);
            return;
        }
        const task = signalTasks[currentTaskIndex];
        gamePrompt.textContent = task.prompt;
        generateFlyingWords(signals);
    } else if (currentTaskSet === 'verbs') {
        if (currentTaskIndex >= verbTasks.length) {
            gamePrompt.textContent = 'You are a Verb Tense Master! 🎉';
            flyingWordsContainer.innerHTML = '';
            return;
        }
        const task = verbTasks[currentTaskIndex];
        gamePrompt.textContent = task.prompt;
        generateFlyingWords(verbs);
    }
}

function generateFlyingWords(sourceWords) {
    flyingWordsContainer.innerHTML = '';
    
    let allWords = [].concat(...Object.values(sourceWords));
    
    allWords.forEach(wordText => {
        const word = document.createElement('div');
        word.textContent = wordText;
        word.classList.add('flying-word');
        word.style.left = Math.random() * 100 + 'vw';
        word.style.top = Math.random() * 80 + '%';
        word.style.animationDelay = `-${Math.random() * 5}s`;
        word.addEventListener('click', () => handleWordClick(wordText, sourceWords));
        flyingWordsContainer.appendChild(word);
    });
}

function handleWordClick(clickedWord, sourceWords) {
    const currentTaskType = currentTaskSet === 'signals' ? signalTasks[currentTaskIndex].type : verbTasks[currentTaskIndex].type;
    const correctWords = sourceWords[currentTaskType];

    if (correctWords.includes(clickedWord)) {
        dingSound.play();
        currentTaskIndex++;
        gamePrompt.textContent = 'Correct! Next task...';
        setTimeout(startTask, 1500);
    } else {
        buzzSound.play();
    }
}