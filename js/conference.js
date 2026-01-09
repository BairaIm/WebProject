const form = document.getElementById('conferenceForm');
const topicField = document.getElementById('topicField');
const reportRadios = document.querySelectorAll('input[name="report"]');
const submitBtn = document.getElementById('submitBtn');

// Показать/скрыть поле темы доклада
reportRadios.forEach(radio => {
    radio.addEventListener('change', function() {
        topicField.classList.toggle('show', this.value === 'yes');
        document.getElementById('topic').required = this.value === 'yes';
    });
});

// Валидация в реальном времени
form.addEventListener('input', validateField);
form.addEventListener('change', validateField);

function validateField(e) {
    const field = e.target;
    const errorEl = field.parentNode.querySelector('.error') || 
                    document.querySelector(`[data-error="${field.name}"]`);
    
    // Удаляем ошибку
    field.style.borderColor = '#e1e5e9';
    if (errorEl) errorEl.textContent = '';

    // Проверки
    let isValid = true;
    const value = field.value.trim();

    if (field.hasAttribute('required') && !value) {
        isValid = false;
    } else if (field.name === 'phone' && value) {
        if (!/^\+7[0-9]{9}$/.test(value.replace(/\D/g, ''))) {
            errorEl.textContent = 'Телефон: +7XXXXXXXXX (11 цифр)';
            isValid = false;
        }
    } else if (['surname', 'firstName', 'patronymic'].includes(field.name) && value) {
        if (!/^[А-Яа-яЁё]+$/u.test(value)) {
            errorEl.textContent = 'Только русские буквы';
            isValid = false;
        }
    } else if (field.name === 'topic' && value && value.length < 10) {
        errorEl.textContent = 'Минимум 10 символов';
        isValid = false;
    }

    if (!isValid) {
        field.style.borderColor = '#e74c3c';
    }
}

// Финальная валидация формы
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Очищаем все ошибки
    document.querySelectorAll('.error').forEach(el => el.textContent = '');
    document.querySelectorAll('input, select, textarea').forEach(el => {
        el.style.borderColor = '#e1e5e9';
    });

    let isValid = true;

    // Проверка обязательных полей
    const requiredFields = ['surname', 'firstName', 'patronymic', 'phone', 'email', 'section'];
    requiredFields.forEach(name => {
        const field = document.getElementById(name);
        if (!field.value.trim()) {
            showError(field, `${field.name === 'phone' ? 'Телефон' : 
                                field.name === 'email' ? 'Email' : 
                                field.name === 'section' ? 'Секция' : 'Поле'} обязательно`);
            isValid = false;
        }
    });

    // Специфические проверки
    // const phone = document.getElementById('phone').value.replace(/\D/g, '');
    // if (!/^\+7[0-9]{9}$/.test(phone)) {
    //     showError(document.getElementById('phone'), 'Формат: +7XXXXXXXXX');
    //     isValid = false;
    // }

    const topic = document.getElementById('topic');
    if (topic.required && (!topic.value.trim() || topic.value.trim().length < 10)) {
        showError(topic, 'Тема доклада: минимум 10 символов');
        isValid = false;
    }

    if (isValid) {
        submitBtn.textContent = '✅ Регистрация отправлена!';
        submitBtn.disabled = true;
        submitBtn.style.background = '#27ae60';
        
        // Имитация отправки
        setTimeout(() => {
            alert('🎉 Успешная регистрация!\nДанные отправлены на проверку.');
        }, 1000);
    }
});

function showError(field, message) {
    const errorEl = field.parentNode.querySelector('.error') || 
                    document.querySelector(`[data-error="${field.name}"]`);
    if (errorEl) errorEl.textContent = message;
    field.style.borderColor = '#e74c3c';
}