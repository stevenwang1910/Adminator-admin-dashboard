// 链接生成与样式预览功能实现

// 初始化
function init() {
    // 生成唯一问卷链接
    generateSurveyLink();
    
    // 绑定复制链接事件
    document.getElementById('copy-link').addEventListener('click', copyLink);
    
    // 绑定样式自定义事件
    document.getElementById('bg-color').addEventListener('change', updateStyle);
    document.getElementById('font-family').addEventListener('change', updateStyle);
    document.getElementById('theme').addEventListener('change', updateStyle);
    
    // 绑定预览按钮事件
    document.getElementById('pc-preview').addEventListener('click', () => showPreview('pc'));
    document.getElementById('mobile-preview').addEventListener('click', () => showPreview('mobile'));
}

// 生成唯一问卷链接
function generateSurveyLink() {
    // 生成随机ID
    const surveyId = Math.random().toString(36).substring(2, 10);
    const link = `http://localhost:8080/survey/${surveyId}`;
    document.getElementById('survey-link').value = link;
    
    // 生成二维码（这里使用占位符）
    const qrCodeContainer = document.getElementById('qr-code-container');
    qrCodeContainer.innerHTML = `
        <div class="qr-code-placeholder">
            <img src="assets/static/images/qr-placeholder.png" alt="二维码">
            <p>${link}</p>
        </div>
    `;
}

// 复制链接
function copyLink() {
    const linkInput = document.getElementById('survey-link');
    linkInput.select();
    document.execCommand('copy');
    alert('链接已复制到剪贴板');
}

// 更新样式
function updateStyle() {
    const bgColor = document.getElementById('bg-color').value;
    const fontFamily = document.getElementById('font-family').value;
    const theme = document.getElementById('theme').value;
    
    // 保存样式设置
    const styleSettings = {
        bgColor,
        fontFamily,
        theme
    };
    localStorage.setItem('surveyStyle', JSON.stringify(styleSettings));
    
    // 更新预览
    showPreview('pc');
}

// 显示预览
function showPreview(device) {
    const previewContainer = document.getElementById('preview-container');
    const styleSettings = JSON.parse(localStorage.getItem('surveyStyle')) || {
        bgColor: '#ffffff',
        fontFamily: 'Arial',
        theme: 'light'
    };
    
    const previewHtml = `
        <div class="preview ${device}">
            <style>
                .preview-content {
                    background-color: ${styleSettings.bgColor};
                    font-family: ${styleSettings.fontFamily};
                    color: ${styleSettings.theme === 'dark' ? '#ffffff' : '#333333'};
                    padding: 20px;
                    border-radius: 8px;
                }
            </style>
            <div class="preview-content">
                <h2>问卷预览</h2>
                <p>这是问卷的预览内容...</p>
                <div class="question-preview">
                    <h3>1. 你对我们的服务满意吗？</h3>
                    <div class="options-preview">
                        <label><input type="radio" name="q1"> 非常满意</label>
                        <label><input type="radio" name="q1"> 满意</label>
                        <label><input type="radio" name="q1"> 一般</label>
                        <label><input type="radio" name="q1"> 不满意</label>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    previewContainer.innerHTML = previewHtml;
}

// 页面加载完成后初始化
window.addEventListener('load', init);