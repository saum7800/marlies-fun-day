// Game State
const gameState = {
    puzzle1Complete: false,
    puzzle2Complete: false
};

// Password reveal configuration
const PASSWORD_STAGES = {
    initial: '_ _ _ _ _ _ _ _ + _ _',
    afterPuzzle1: '_ _ _ V R M _ G + X Q',
    final: '8 4 9 V R M 3 G + X Q'
};

// DOM Elements
const welcomeModal = document.getElementById('welcomeModal');
const closeWelcome = document.getElementById('closeWelcome');
const crosswordModal = document.getElementById('crosswordModal');
const mathModal = document.getElementById('mathModal');
const congratsModal = document.getElementById('congratsModal');
const passwordProgress = document.getElementById('passwordProgress');
const circle1 = document.getElementById('circle1');
const circle2 = document.getElementById('circle2');
const connectedLines = document.getElementById('connectedLines');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    // No state persistence - starts fresh each time
});

// Event Listeners
function setupEventListeners() {
    // Welcome Modal
    closeWelcome.addEventListener('click', () => {
        welcomeModal.classList.remove('active');
    });

    // Circle Clicks
    circle1.addEventListener('click', () => {
        openModal(crosswordModal);
    });

    circle2.addEventListener('click', () => {
        openModal(mathModal);
    });

    // Close Modal Buttons
    document.querySelectorAll('.close-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            closeModal(e.target.closest('.modal'));
        });
    });

    // Close modals on backdrop click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal);
            }
        });
    });

    // Crossword Password Submit
    document.getElementById('submitCrossword').addEventListener('click', checkCrosswordPassword);
    document.getElementById('crosswordPassword').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkCrosswordPassword();
    });

    // Math Password Submit
    document.getElementById('submitMath').addEventListener('click', checkMathPassword);
    document.getElementById('mathPassword').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkMathPassword();
    });

    // Hint Toggle
    document.querySelector('.hint-toggle').addEventListener('click', function() {
        const hintContent = document.querySelector('.hint-content');
        hintContent.classList.toggle('visible');
        this.textContent = hintContent.classList.contains('visible') ? 'Hide Hints' : 'Show Hints';
    });

    // Setup draggable connected lines
    setupDraggableLines();
}

// Draggable Connected Lines Functionality
function setupDraggableLines() {
    let isDragging = false;
    let currentX;
    let currentY;
    let initialX;
    let initialY;
    let xOffset = 0;
    let yOffset = 0;

    connectedLines.addEventListener('mousedown', dragStart);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', dragEnd);

    // Touch events for mobile
    connectedLines.addEventListener('touchstart', dragStart);
    document.addEventListener('touchmove', drag);
    document.addEventListener('touchend', dragEnd);

    function dragStart(e) {
        if (e.type === 'touchstart') {
            initialX = e.touches[0].clientX - xOffset;
            initialY = e.touches[0].clientY - yOffset;
        } else {
            initialX = e.clientX - xOffset;
            initialY = e.clientY - yOffset;
        }

        if (e.target === connectedLines || connectedLines.contains(e.target)) {
            isDragging = true;
        }
    }

    function drag(e) {
        if (isDragging) {
            e.preventDefault();

            if (e.type === 'touchmove') {
                currentX = e.touches[0].clientX - initialX;
                currentY = e.touches[0].clientY - initialY;
            } else {
                currentX = e.clientX - initialX;
                currentY = e.clientY - initialY;
            }

            xOffset = currentX;
            yOffset = currentY;

            setTranslate(currentX, currentY, connectedLines);
        }
    }

    function dragEnd(e) {
        initialX = currentX;
        initialY = currentY;
        isDragging = false;
    }

    function setTranslate(xPos, yPos, el) {
        el.style.transform = `translate3d(${xPos}px, ${yPos}px, 0)`;
    }
}

// Modal Functions
function openModal(modal) {
    modal.classList.add('active');
}

function closeModal(modal) {
    modal.classList.remove('active');
}

// Password Checking
function checkCrosswordPassword() {
    const input = document.getElementById('crosswordPassword');
    const error = document.getElementById('crosswordError');
    const password = input.value.toUpperCase().trim();

    if (password === 'VRMGXQ') {
        gameState.puzzle1Complete = true;
        updatePasswordDisplay(PASSWORD_STAGES.afterPuzzle1);

        // Show success and close modal
        error.style.color = '#27ae60';
        error.textContent = 'Correct! Well done!';

        setTimeout(() => {
            closeModal(crosswordModal);
            error.textContent = '';
            input.value = '';

            // Show second circle
            circle2.classList.remove('hidden');
        }, 1500);
    } else {
        error.style.color = '#e74c3c';
        error.textContent = 'Incorrect password. Try again!';
        input.value = '';
    }
}

function checkMathPassword() {
    const input = document.getElementById('mathPassword');
    const error = document.getElementById('mathError');
    const password = input.value.trim();

    if (password === '8493') {
        gameState.puzzle2Complete = true;
        updatePasswordDisplay(PASSWORD_STAGES.final);

        // Show success
        error.style.color = '#27ae60';
        error.textContent = 'Correct! Amazing!';

        setTimeout(() => {
            closeModal(mathModal);
            error.textContent = '';
            input.value = '';

            // Show congratulations
            setTimeout(() => {
                openModal(congratsModal);
            }, 500);
        }, 1500);
    } else {
        error.style.color = '#e74c3c';
        error.textContent = 'Incorrect password. Try again!';
        input.value = '';
    }
}

// Password Display
function updatePasswordDisplay(passwordText) {
    passwordProgress.textContent = passwordText;

    // Add animation
    passwordProgress.style.animation = 'none';
    setTimeout(() => {
        passwordProgress.style.animation = 'pulse 0.5s ease-in-out';
    }, 10);
}

// State Persistence - DISABLED (game resets on each reload)
// Uncomment these functions and add back the function calls if you want to save progress
/*
function saveGameState() {
    localStorage.setItem('marliesFunDay', JSON.stringify(gameState));
}

function loadGameState() {
    const saved = localStorage.getItem('marliesFunDay');
    if (saved) {
        Object.assign(gameState, JSON.parse(saved));

        // Restore UI state
        if (gameState.puzzle1Complete) {
            updatePasswordDisplay(PASSWORD_STAGES.afterPuzzle1);
            circle2.classList.remove('hidden');
        }

        if (gameState.puzzle2Complete) {
            updatePasswordDisplay(PASSWORD_STAGES.final);
            circle2.classList.remove('hidden');
        }
    }
}
*/

// Add some CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }

    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(style);
