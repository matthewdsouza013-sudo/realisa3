// Quiz JavaScript functionality
let currentQuestion = 1;
const totalQuestions = 10;

function updateProgress() {
    const progress = (currentQuestion / totalQuestions) * 100;
    document.querySelector('.progress-fill').style.width = progress + '%';
}

function scrollToNext() {
    const questions = document.querySelectorAll('.question');
    if (currentQuestion < totalQuestions) {
        questions[currentQuestion].scrollIntoView({ behavior: 'smooth' });
        currentQuestion++;
        updateProgress();
    }
}

// Add click listeners to radio buttons
document.addEventListener('DOMContentLoaded', function() {
    const radioButtons = document.querySelectorAll('input[type="radio"]');
    radioButtons.forEach(radio => {
        radio.addEventListener('change', function() {
            setTimeout(scrollToNext, 500);
        });
    });
    updateProgress();
});

function validateForm() {
    const questions = document.querySelectorAll('.question');
    let allAnswered = true;
    
    questions.forEach((question, index) => {
        const radios = question.querySelectorAll('input[type="radio"]');
        let answered = false;
        
        radios.forEach(radio => {
            if (radio.checked) {
                answered = true;
            }
        });
        
        if (!answered) {
            allAnswered = false;
            question.style.borderLeftColor = '#e74c3c';
        } else {
            question.style.borderLeftColor = '#27ae60';
        }
    });
    
    if (!allAnswered) {
        alert('Please answer all questions before submitting!');
        return false;
    }
    
    return true;
}
