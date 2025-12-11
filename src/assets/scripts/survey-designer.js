// 问卷设计器功能实现

// 题目类型配置
const questionTypes = {
    'single-choice': {
        name: '单选题',
        template: `
            <div class="question single-choice">
                <div class="question-header">
                    <input type="text" class="question-title" placeholder="请输入题目">
                    <div class="question-actions">
                        <button class="move-up">↑</button>
                        <button class="move-down">↓</button>
                        <button class="copy">复制</button>
                        <button class="delete">删除</button>
                    </div>
                </div>
                <div class="options">
                    <div class="option">
                        <input type="text" placeholder="选项1">
                    </div>
                    <div class="option">
                        <input type="text" placeholder="选项2">
                    </div>
                    <button class="add-option">添加选项</button>
                </div>
            </div>
        `
    },
    'multiple-choice': {
        name: '多选题',
        template: `
            <div class="question multiple-choice">
                <div class="question-header">
                    <input type="text" class="question-title" placeholder="请输入题目">
                    <div class="question-actions">
                        <button class="move-up">↑</button>
                        <button class="move-down">↓</button>
                        <button class="copy">复制</button>
                        <button class="delete">删除</button>
                    </div>
                </div>
                <div class="options">
                    <div class="option">
                        <input type="text" placeholder="选项1">
                    </div>
                    <div class="option">
                        <input type="text" placeholder="选项2">
                    </div>
                    <button class="add-option">添加选项</button>
                </div>
            </div>
        `
    },
    'rating': {
        name: '打分题',
        template: `
            <div class="question rating">
                <div class="question-header">
                    <input type="text" class="question-title" placeholder="请输入题目">
                    <div class="question-actions">
                        <button class="move-up">↑</button>
                        <button class="move-down">↓</button>
                        <button class="copy">复制</button>
                        <button class="delete">删除</button>
                    </div>
                </div>
                <div class="rating-settings">
                    <div class="setting-group">
                        <label>评分范围:</label>
                        <input type="number" class="min-score" value="1">
                        <span> - </span>
                        <input type="number" class="max-score" value="10">
                    </div>
                </div>
            </div>
        `
    },
    'text': {
        name: '文本输入题',
        template: `
            <div class="question text">
                <div class="question-header">
                    <input type="text" class="question-title" placeholder="请输入题目">
                    <div class="question-actions">
                        <button class="move-up">↑</button>
                        <button class="move-down">↓</button>
                        <button class="copy">复制</button>
                        <button class="delete">删除</button>
                    </div>
                </div>
                <div class="text-settings">
                    <div class="setting-group">
                        <label>输入类型:</label>
                        <select class="input-type">
                            <option value="short">短文本</option>
                            <option value="long">长文本</option>
                        </select>
                    </div>
                </div>
            </div>
        `
    }
};

// 初始化
function init() {
    // 绑定题型选择按钮事件
    document.querySelectorAll('.type-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.getAttribute('data-type');
            addQuestion(type);
        });
    });

    // 绑定问卷设置事件
    document.getElementById('survey-title').addEventListener('input', saveSurveySettings);
    document.getElementById('survey-description').addEventListener('input', saveSurveySettings);
    document.getElementById('start-time').addEventListener('change', saveSurveySettings);
    document.getElementById('end-time').addEventListener('change', saveSurveySettings);
}

// 添加题目
function addQuestion(type) {
    const questionList = document.getElementById('question-list');
    const questionDiv = document.createElement('div');
    questionDiv.innerHTML = questionTypes[type].template;
    questionList.appendChild(questionDiv);
    
    // 绑定题目操作事件
    bindQuestionActions(questionDiv);
}

// 绑定题目操作事件
function bindQuestionActions(questionDiv) {
    // 移动题目
    questionDiv.querySelector('.move-up').addEventListener('click', () => moveQuestion(questionDiv, 'up'));
    questionDiv.querySelector('.move-down').addEventListener('click', () => moveQuestion(questionDiv, 'down'));
    
    // 复制题目
    questionDiv.querySelector('.copy').addEventListener('click', () => copyQuestion(questionDiv));
    
    // 删除题目
    questionDiv.querySelector('.delete').addEventListener('click', () => deleteQuestion(questionDiv));
    
    // 添加选项
    const addOptionBtn = questionDiv.querySelector('.add-option');
    if (addOptionBtn) {
        addOptionBtn.addEventListener('click', () => addOption(questionDiv));
    }
}

// 移动题目
function moveQuestion(questionDiv, direction) {
    const questionList = document.getElementById('question-list');
    const questions = Array.from(questionList.children);
    const index = questions.indexOf(questionDiv);
    
    if (direction === 'up' && index > 0) {
        questionList.insertBefore(questionDiv, questions[index - 1]);
    } else if (direction === 'down' && index < questions.length - 1) {
        questionList.insertBefore(questionDiv, questions[index + 2] || null);
    }
}

// 复制题目
function copyQuestion(questionDiv) {
    const questionList = document.getElementById('question-list');
    const clone = questionDiv.cloneNode(true);
    questionList.appendChild(clone);
    bindQuestionActions(clone);
}

// 删除题目
function deleteQuestion(questionDiv) {
    if (confirm('确定要删除这个题目吗？')) {
        questionDiv.remove();
    }
}

// 添加选项
function addOption(questionDiv) {
    const optionsDiv = questionDiv.querySelector('.options');
    const optionDiv = document.createElement('div');
    optionDiv.className = 'option';
    optionDiv.innerHTML = `<input type="text" placeholder="选项${optionsDiv.children.length}">`;
    optionsDiv.insertBefore(optionDiv, optionsDiv.querySelector('.add-option'));
}

// 保存问卷设置
function saveSurveySettings() {
    const settings = {
        title: document.getElementById('survey-title').value,
        description: document.getElementById('survey-description').value,
        startTime: document.getElementById('start-time').value,
        endTime: document.getElementById('end-time').value
    };
    localStorage.setItem('surveySettings', JSON.stringify(settings));
}

// 加载问卷设置
function loadSurveySettings() {
    const settings = JSON.parse(localStorage.getItem('surveySettings'));
    if (settings) {
        document.getElementById('survey-title').value = settings.title;
        document.getElementById('survey-description').value = settings.description;
        document.getElementById('start-time').value = settings.startTime;
        document.getElementById('end-time').value = settings.endTime;
    }
}

// 页面加载完成后初始化
window.addEventListener('load', () => {
    init();
    loadSurveySettings();
});