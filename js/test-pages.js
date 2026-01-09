document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('testForm');
    const submitBtn = document.getElementById('submitBtn');
    const results = document.getElementById('results');
    const scoreEl = document.getElementById('score');
    const detailsEl = document.getElementById('details');
    const resetBtn = document.getElementById('resetBtn');
    const rangeValue = document.querySelector('.question__range-value');

    // Обработчик range
    const rangeInput = document.querySelector('input[type="range"]');
    const rangeSpan = document.querySelector('[data-range="q5"]');
    
    rangeInput.addEventListener('input', function() {
        rangeSpan.textContent = this.value;
    });

    // Правильные ответы
    const correctAnswers = {
        q1: 'a',
        q2: 'b', 
        q3: 'cascading style sheets',
        q4: ['html', 'css', 'js'], // все кроме python
        q5: null, // сабъективный
        q6: null  // сабъективный
    };

    submitBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        let score = 0;
        let total = 4; // первые 4 вопроса
        let details = [];

        // Проверка Q1 (radio)
        const q1 = form.querySelector('input[name="q1"]:checked');
        if (q1 && q1.value === correctAnswers.q1) {
            score++;
            details.push('<div class="result-item correct">✅ Вопрос 1: Правильно (HTML = HyperText Markup Language)</div>');
        } else {
            details.push('<div class="result-item incorrect">❌ Вопрос 1: Неправильно. Правильный ответ: HyperText Markup Language</div>');
        }

        // Проверка Q2 (radio)
        const q2 = form.querySelector('input[name="q2"]:checked');
        if (q2 && q2.value === correctAnswers.q2) {
            score++;
            details.push('<div class="result-item correct">✅ Вопрос 2: Правильно (&lt;a&gt; тег)</div>');
        } else {
            details.push('<div class="result-item incorrect">❌ Вопрос 2: Неправильно. Правильный ответ: &lt;a&gt;</div>');
        }

        // Проверка Q3 (text) - нечувствительно к регистру
        const q3 = form.q3.value.trim().toLowerCase();
        if (q3.includes('css') || q3.includes('style') || q3.includes('стили')) {
            score++;
            details.push('<div class="result-item correct">✅ Вопрос 3: Правильно (CSS стилизует)</div>');
        } else {
            details.push('<div class="result-item incorrect">❌ Вопрос 3: Неправильно. Правильный ответ: стилизует веб-страницы</div>');
        }

        // Проверка Q4 (checkbox)
        const q4Checked = Array.from(form.q4).filter(cb => cb.checked).map(cb => cb.value);
        const correctQ4 = correctAnswers.q4;
        const isCorrectQ4 = correctQ4.every(ans => q4Checked.includes(ans)) && 
                           !q4Checked.includes('python');
        
        if (isCorrectQ4) {
            score++;
            details.push('<div class="result-item correct">✅ Вопрос 4: Правильно (HTML, CSS, JS)</div>');
        } else {
            details.push('<div class="result-item incorrect">❌ Вопрос 4: Неправильно. Python не для веба</div>');
        }

        // Вывод результатов
        const percentage = Math.round((score / total) * 100);
        scoreEl.innerHTML = `<span class="${score === total ? 'correct' : 'incorrect'}">${score}/${total} (${percentage}%)</span>`;
        detailsEl.innerHTML = details.join('');
        
        form.style.display = 'none';
        results.style.display = 'block';
    });

    resetBtn.addEventListener('click', function() {
        form.reset();
        form.style.display = 'block';
        results.style.display = 'none';
        rangeSpan.textContent = '5';
    });
});
