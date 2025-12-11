class Question {
    constructor(id, text, type, options, correctAnswer, points, difficulty) {
        this.id = id;
        this.text = text;
        this.type = type; // radio, checkbox, select, text, drag
        this.options = options;
        this.correctAnswer = correctAnswer;
        this.points = points;
        this.difficulty = difficulty;
    }
}

class Quiz {
    constructor(questions) {
        this.allQuestions = questions;
        this.currentQuestions = [];
        this.currentIndex = 0;
        this.score = 0;
        this.userName = '';
        this.userGroup = '';
    }

    init(name, group, difficulty) {
        this.userName = name;
        this.userGroup = group;
        this.score = 0;
        this.currentIndex = 0;
        
        const filtered = this.allQuestions.filter(q => q.difficulty === difficulty);
        
        this.currentQuestions = filtered.sort(() => Math.random() - 0.5).slice(0, 10);
        
        const footerInfo = document.getElementById('footer-info');
        if(footerInfo) {
            footerInfo.innerHTML = `Студент: <strong>${name}</strong> (${group})`;
        }
    }

    getCurrentQuestion() {
        return this.currentQuestions[this.currentIndex];
    }
}

const questionBank = [
    // Початковий рівень складності
    { id: 'e1', difficulty: 'easy', text: 'Ключове слово для оголошення функції?', type: 'radio', options: ['func', 'function', 'define'], correctAnswer: 'function', points: 1 },
    { id: 'e2', difficulty: 'easy', text: 'Як викликати функцію "run"?', type: 'radio', options: ['run', 'run()', 'call run'], correctAnswer: 'run()', points: 1 },
    { id: 'e3', difficulty: 'easy', text: 'Що повертає функція без return?', type: 'select', options: ['null', '0', 'undefined'], correctAnswer: 'undefined', points: 1 },
    { id: 'e4', difficulty: 'easy', text: 'Змінні в дужках при створенні функції - це...', type: 'text', options: [], correctAnswer: 'параметри', points: 1 },
    { id: 'e5', difficulty: 'easy', text: 'Символ стрілкової функції?', type: 'radio', options: ['->', '=>', ':='], correctAnswer: '=>', points: 1 },
    { id: 'e6', difficulty: 'easy', text: 'Де ставиться return?', type: 'select', options: ['На початку', 'В кінці дії', 'Поза функцією'], correctAnswer: 'В кінці дії', points: 1 },
    { id: 'e7', difficulty: 'easy', text: 'Чи може функція бути без параметрів?', type: 'radio', options: ['Так', 'Ні'], correctAnswer: 'Так', points: 1 },
    { id: 'e8', difficulty: 'easy', text: 'Правильний Function Expression:', type: 'radio', options: ['const f = function(){}', 'func f = ()'], correctAnswer: 'const f = function(){}', points: 1 },
    { id: 'e9', difficulty: 'easy', text: 'Роздільник параметрів:', type: 'radio', options: ['Кома', 'Крапка', 'Пробіл'], correctAnswer: 'Кома', points: 1 },
    { id: 'e10', difficulty: 'easy', text: 'Результат: function s(){return 5} s()', type: 'text', options: [], correctAnswer: '5', points: 1 },
    { id: 'e11', difficulty: 'easy', text: 'Слово для повернення результату:', type: 'text', options: [], correctAnswer: 'return', points: 1 },
    { id: 'e12', difficulty: 'easy', text: 'Функція без імені:', type: 'select', options: ['Анонімна', 'Пуста', 'Скрита'], correctAnswer: 'Анонімна', points: 1 },
    { id: 'e13', difficulty: 'easy', text: 'Виклик функції в іншій функції можливий?', type: 'radio', options: ['Так', 'Ні'], correctAnswer: 'Так', points: 1 },
    { id: 'e14', difficulty: 'easy', text: 'Дужки для тіла функції:', type: 'radio', options: ['()', '{}', '[]'], correctAnswer: '{}', points: 1 },
    { id: 'e15', difficulty: 'easy', text: 'Дані при виклику функції - це...', type: 'text', options: [], correctAnswer: 'аргументи', points: 1 },

    // Середній рівень складнрсті
    { id: 'm1', difficulty: 'medium', text: 'Способи оголошення (кілька):', type: 'checkbox', options: ['Function Declaration', 'Function Expression', 'Arrow Function', 'Var Function'], correctAnswer: ['Function Declaration', 'Function Expression', 'Arrow Function'], points: 2 },
    { id: 'm2', difficulty: 'medium', text: 'Параметр за замовчуванням b=1:', type: 'radio', options: ['(a, b=1)', '(a, b:1)', '(a, default b)'], correctAnswer: '(a, b=1)', points: 2 },
    { id: 'm3', difficulty: 'medium', text: 'Що таке Hoisting?', type: 'select', options: ['Виклик до оголошення', 'Видалення', 'Копіювання'], correctAnswer: 'Виклик до оголошення', points: 2 },
    { id: 'm4', difficulty: 'medium', text: 'Функція як аргумент - це:', type: 'text', options: [], correctAnswer: 'callback', points: 2 },
    { id: 'm5', difficulty: 'medium', text: 'Знайдіть пари:', type: 'drag', options: { items: ['arguments', 'return'], zones: ['Псевдомасив', 'Вихід з функції'] }, correctAnswer: { 'Псевдомасив': 'arguments', 'Вихід з функції': 'return' }, points: 2 },
    { id: 'm6', difficulty: 'medium', text: 'this у стрілкових функціях:', type: 'radio', options: ['Немає власного', 'Завжди global', 'Є власний'], correctAnswer: 'Немає власного', points: 2 },
    { id: 'm7', difficulty: 'medium', text: 'Результат ((x)=>x*2)(4):', type: 'text', options: [], correctAnswer: '8', points: 2 },
    { id: 'm8', difficulty: 'medium', text: 'Область видимості змінних:', type: 'select', options: ['Локальна+Глобальна', 'Тільки локальна', 'Тільки глобальна'], correctAnswer: 'Локальна+Глобальна', points: 2 },
    { id: 'm9', difficulty: 'medium', text: 'arguments у стрілкових функціях є?', type: 'radio', options: ['Ні', 'Так'], correctAnswer: 'Ні', points: 2 },
    { id: 'm10', difficulty: 'medium', text: 'Чиста функція:', type: 'radio', options: ['Без побічних ефектів', 'Без аргументів', 'Без коду'], correctAnswer: 'Без побічних ефектів', points: 2 },
    { id: 'm11', difficulty: 'medium', text: 'Виправте стрілку: x -> x*x', type: 'debug', options: [], correctAnswer: 'x => x*x', points: 2 },
    { id: 'm12', difficulty: 'medium', text: 'Метод перебору масиву:', type: 'radio', options: ['forEach', 'push', 'join'], correctAnswer: 'forEach', points: 2 },
    { id: 'm13', difficulty: 'medium', text: 'Рекурсія викликає...', type: 'select', options: ['Саму себе', 'Помилку', 'Змінну'], correctAnswer: 'Саму себе', points: 2 },
    { id: 'm14', difficulty: 'medium', text: 'Rest-параметр ...args ставиться:', type: 'radio', options: ['В кінці', 'На початку', 'Де завгодно'], correctAnswer: 'В кінці', points: 2 },
    { id: 'm15', difficulty: 'medium', text: 'Якщо аргументів менше ніж параметрів:', type: 'radio', options: ['Вони undefined', 'Помилка', 'Вони null'], correctAnswer: 'Вони undefined', points: 2 },

    // Складнний рівень складності
    { id: 'h1', difficulty: 'hard', text: 'Що таке замикання?', type: 'radio', options: ['Функція + лексичне оточення', 'Функція без return', 'Закритий код'], correctAnswer: 'Функція + лексичне оточення', points: 3 },
    { id: 'h2', difficulty: 'hard', text: 'Що таке IIFE?', type: 'select', options: ['Immediately Invoked Function Expression', 'Internal Interface', 'Iteration Error'], correctAnswer: 'Immediately Invoked Function Expression', points: 3 },
    { id: 'h3', difficulty: 'hard', text: 'Метод для прив\'язки контексту:', type: 'text', options: [], correctAnswer: 'bind', points: 3 },
    { id: 'h4', difficulty: 'hard', text: 'Співставте методи:', type: 'drag', options: { items: ['call', 'apply'], zones: ['Аргументи через кому', 'Аргументи масивом'] }, correctAnswer: { 'Аргументи через кому': 'call', 'Аргументи масивом': 'apply' }, points: 3 },
    { id: 'h5', difficulty: 'hard', text: 'Повернути об\'єкт: () => {a:1}', type: 'debug', options: [], correctAnswer: '() => ({a:1})', points: 3 },
    { id: 'h6', difficulty: 'hard', text: 'Результат: let a=1; {let a=2} log(a)', type: 'text', options: [], correctAnswer: '1', points: 3 },
    { id: 'h7', difficulty: 'hard', text: 'f(a)(b) це:', type: 'text', options: [], correctAnswer: 'currying', points: 3 },
    { id: 'h8', difficulty: 'hard', text: 'Тип arguments:', type: 'radio', options: ['object', 'array', 'undefined'], correctAnswer: 'object', points: 3 },
    { id: 'h9', difficulty: 'hard', text: 'Генератор оголошується:', type: 'radio', options: ['function*', 'gen func', 'async'], correctAnswer: 'function*', points: 3 },
    { id: 'h10', difficulty: 'hard', text: 'this у strict mode:', type: 'radio', options: ['undefined', 'window', 'null'], correctAnswer: 'undefined', points: 3 },
    { id: 'h11', difficulty: 'hard', text: 'Spread (...) при виклику:', type: 'select', options: ['Розгортає масив', 'Збирає в масив', 'Нічого'], correctAnswer: 'Розгортає масив', points: 3 },
    { id: 'h12', difficulty: 'hard', text: 'Стрілкова квадрат числа (без пробілів):', type: 'text', options: [], correctAnswer: 'x=>x*x', points: 3 },
    { id: 'h13', difficulty: 'hard', text: 'Чи спливають стрілкові функції?', type: 'radio', options: ['Ні', 'Так'], correctAnswer: 'Ні', points: 3 },
    { id: 'h14', difficulty: 'hard', text: 'Зона до ініціалізації let/const:', type: 'select', options: ['Temporal Dead Zone', 'Error Zone', 'Void'], correctAnswer: 'Temporal Dead Zone', points: 3 },
    { id: 'h15', difficulty: 'hard', text: 'Виклик класу без new:', type: 'radio', options: ['Помилка', 'Створення об\'єкту', 'undefined'], correctAnswer: 'Помилка', points: 3 }
];


const quiz = new Quiz(questionBank);
const loginForm = document.getElementById('login-form');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionContainer = document.getElementById('question-container');

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('username').value;
        const group = document.getElementById('groupname').value;
        const difficulty = document.getElementById('difficulty').value;

        if (name && group) {
            // Запускаємо тест
            quiz.init(name, group, difficulty);
            
            // Перемикаємо екрани
            document.getElementById('login-screen').classList.remove('active');
            quizScreen.classList.remove('hidden');
            quizScreen.classList.add('active');
            
            // Показуємо перше питання
            renderQuestion();
        } else {
            alert('Заповніть ім\'я та групу!');
        }
    });
}

function renderQuestion() {
    const q = quiz.getCurrentQuestion();
    
    if (!q) { 
        finishQuiz(); 
        return; 
    }

    const counterEl = document.getElementById('question-counter');
    if(counterEl) counterEl.textContent = `Питання ${quiz.currentIndex + 1}/10`;
    
    let html = `<div class="question-block">
        <h3>${q.text}</h3>`;

    if (q.type === 'radio') {
        q.options.forEach(opt => {
            html += `<label style="display:block;"><input type="radio" name="answer" value="${opt}"> ${opt}</label>`;
        });
    } else if (q.type === 'checkbox') {
        q.options.forEach(opt => {
            html += `<label style="display:block;"><input type="checkbox" name="answer" value="${opt}"> ${opt}</label>`;
        });
    } else if (q.type === 'select') {
        html += `<select id="select-answer" style="width:100%"><option value="">Оберіть...</option>`;
        q.options.forEach(opt => html += `<option value="${opt}">${opt}</option>`);
        html += `</select>`;
    } else if (q.type === 'text' || q.type === 'debug') {
        html += `<input type="text" id="text-answer" style="width:100%" placeholder="Ваша відповідь">`;
        if (q.type === 'debug') html += `<small style="color:gray">Виправте код</small>`;
    } else if (q.type === 'drag') {
        html += `<div class="draggable-container">`;
        q.options.items.forEach(item => html += `<div class="draggable" draggable="true" id="${item}">${item}</div>`);
        html += `</div><div class="dropzone-container">`;
        q.options.zones.forEach(zone => html += `<div class="dropzone" data-zone="${zone}"><strong>${zone}:</strong> </div>`);
        html += `</div>`;
    }

    html += `</div>`;
    questionContainer.innerHTML = html;

    if (q.type === 'drag') initDragAndDrop();
}

function initDragAndDrop() {
    const draggables = document.querySelectorAll('.draggable');
    const dropzones = document.querySelectorAll('.dropzone');

    draggables.forEach(d => {
        d.addEventListener('dragstart', (e) => e.dataTransfer.setData('text', e.target.id));
    });

    dropzones.forEach(z => {
        z.addEventListener('dragover', (e) => {
            e.preventDefault(); 
            z.classList.add('drag-over');
        });
        z.addEventListener('dragleave', () => z.classList.remove('drag-over'));
        z.addEventListener('drop', (e) => {
            e.preventDefault();
            z.classList.remove('drag-over');
            const id = e.dataTransfer.getData('text');
            const item = document.getElementById(id);
            if (item && !z.querySelector('.draggable')) z.appendChild(item);
        });
    });
}

document.getElementById('next-btn').addEventListener('click', () => {
    const q = quiz.getCurrentQuestion();
    let answer;
    let isCorrect = false;

    // Зчитування відповіді
    if (q.type === 'radio') {
        const el = document.querySelector('input[name="answer"]:checked');
        if (el) answer = el.value;
    } else if (q.type === 'checkbox') {
        const els = document.querySelectorAll('input[name="answer"]:checked');
        answer = Array.from(els).map(e => e.value);
    } else if (q.type === 'select') {
        answer = document.getElementById('select-answer').value;
    } else if (q.type === 'text' || q.type === 'debug') {
        answer = document.getElementById('text-answer').value.trim();
    } else if (q.type === 'drag') {
        // Для drag & drop збираємо пари
        answer = {};
        document.querySelectorAll('.dropzone').forEach(z => {
            const item = z.querySelector('.draggable');
            if (item) answer[z.dataset.zone] = item.id;
        });
    }

    if (q.type === 'checkbox') {
        // Перевірка масивів (чи збігаються вибрані з правильними)
        if (answer && answer.length === q.correctAnswer.length && answer.every(v => q.correctAnswer.includes(v))) {
            isCorrect = true;
        }
    } else if (q.type === 'drag') {
        // Перевірка всіх зон
        let correctMatches = 0;
        let total = Object.keys(q.correctAnswer).length;
        for (let zone in answer) {
            if (q.correctAnswer[zone] === answer[zone]) correctMatches++;
        }
        if (correctMatches === total) isCorrect = true;
    } else if (q.type === 'text' || q.type === 'debug') {
        // Просте порівняння тексту (ігноруємо регістр)
        if (answer && answer.toLowerCase().replace(/\s/g,'') === q.correctAnswer.toLowerCase().replace(/\s/g,'')) {
            isCorrect = true;
        }
    } else {
        // Звичайне порівняння (radio, select)
        if (answer === q.correctAnswer) isCorrect = true;
    }

    if (isCorrect) quiz.score += q.points;
    
    quiz.currentIndex++;
    renderQuestion(); // Наступне питання або фініш
});

function finishQuiz() {
    quizScreen.classList.remove('active');
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    resultScreen.classList.add('active');

    document.getElementById('res-name').textContent = quiz.userName;
    document.getElementById('score').textContent = quiz.score;

    const result = {
        name: quiz.userName,
        score: quiz.score,
        date: new Date().toLocaleString()
    };
    localStorage.setItem('lastQuizResult', JSON.stringify(result));
}

document.getElementById('restart-btn').addEventListener('click', () => {
    location.reload();
});