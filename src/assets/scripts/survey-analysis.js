// 答卷统计分析功能实现

// 模拟数据
const mockAnswers = [
    { id: 1, userId: 'user1', submitTime: '2023-11-20 10:00', score: 85 },
    { id: 2, userId: 'user2', submitTime: '2023-11-20 10:30', score: 90 },
    { id: 3, userId: 'user3', submitTime: '2023-11-20 11:00', score: 75 },
    { id: 4, userId: 'user4', submitTime: '2023-11-20 11:30', score: 80 },
    { id: 5, userId: 'user5', submitTime: '2023-11-20 12:00', score: 95 }
];

// 初始化
function init() {
    // 绑定筛选事件
    document.getElementById('apply-filter').addEventListener('click', applyFilter);
    
    // 绑定导出按钮事件
    document.getElementById('export-excel').addEventListener('click', exportToExcel);
    document.getElementById('export-csv').addEventListener('click', exportToCSV);
    
    // 加载图表和表格
    loadCharts();
    loadTable();
}

// 应用筛选
function applyFilter() {
    const startDate = document.getElementById('start-date').value;
    const endDate = document.getElementById('end-date').value;
    const userAttribute = document.getElementById('user-attribute').value;
    
    // 这里可以实现筛选逻辑
    console.log('筛选条件:', startDate, endDate, userAttribute);
    
    // 重新加载图表和表格
    loadCharts();
    loadTable();
}

// 加载图表
function loadCharts() {
    // 柱状图数据
    const barChartData = {
        labels: ['非常满意', '满意', '一般', '不满意'],
        values: [15, 25, 10, 5]
    };
    
    // 饼图数据
    const pieChartData = {
        labels: ['非常满意', '满意', '一般', '不满意'],
        values: [30, 50, 15, 5]
    };
    
    // 渲染柱状图
    renderBarChart(barChartData);
    
    // 渲染饼图
    renderPieChart(pieChartData);
}

// 渲染柱状图
function renderBarChart(data) {
    const barChartContainer = document.getElementById('bar-chart');
    barChartContainer.innerHTML = `
        <div class="chart">
            <div class="chart-title">单选题分布</div>
            <div class="chart-bars">
                ${data.labels.map((label, index) => `
                    <div class="bar">
                        <div class="bar-value">${data.values[index]}</div>
                        <div class="bar-label">${label}</div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// 渲染饼图
function renderPieChart(data) {
    const pieChartContainer = document.getElementById('pie-chart');
    pieChartContainer.innerHTML = `
        <div class="chart">
            <div class="chart-title">单选题占比</div>
            <div class="pie-chart">
                ${data.labels.map((label, index) => `
                    <div class="pie-slice" style="--value: ${data.values[index]}">
                        <span class="slice-label">${label}: ${data.values[index]}%</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// 加载表格
function loadTable() {
    const tableBody = document.getElementById('answer-table').querySelector('tbody');
    tableBody.innerHTML = mockAnswers.map(answer => `
        <tr>
            <td>${answer.id}</td>
            <td>${answer.userId}</td>
            <td>${answer.submitTime}</td>
            <td>${answer.score}</td>
            <td><button class="view-answer">查看详情</button></td>
        </tr>
    `).join('');
    
    // 绑定查看详情按钮事件
    document.querySelectorAll('.view-answer').forEach(btn => {
        btn.addEventListener('click', () => viewAnswerDetails(btn));
    });
}

// 查看答卷详情
function viewAnswerDetails(btn) {
    const row = btn.closest('tr');
    const answerId = row.cells[0].textContent;
    alert(`查看答卷${answerId}的详情`);
}

// 导出到Excel
function exportToExcel() {
    // 这里可以实现Excel导出逻辑
    alert('导出Excel功能');
}

// 导出到CSV
function exportToCSV() {
    // 这里可以实现CSV导出逻辑
    alert('导出CSV功能');
}

// 页面加载完成后初始化
window.addEventListener('load', init);