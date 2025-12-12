/**
 * 会员管理页面脚本
 * 实现会员列表展示、搜索筛选、分页等功能
 */

import '../../styles/members.scss';

// 模拟会员数据
const membersData = [
    { id: 1001, name: '张三', phone: '13800138001', email: 'zhangsan@example.com', level: '钻石会员', points: 12500, registerTime: '2023-01-15', lastLogin: '2024-05-20 14:30', status: 'active' },
    { id: 1002, name: '李四', phone: '13900139002', email: 'lisi@example.com', level: '金卡会员', points: 8900, registerTime: '2023-02-20', lastLogin: '2024-05-19 10:15', status: 'active' },
    { id: 1003, name: '王五', phone: '13700137003', email: 'wangwu@example.com', level: '银卡会员', points: 4500, registerTime: '2023-03-10', lastLogin: '2024-05-18 16:45', status: 'inactive' },
    { id: 1004, name: '赵六', phone: '13600136004', email: 'zhaoliu@example.com', level: '普通会员', points: 1200, registerTime: '2023-04-05', lastLogin: '2024-05-17 09:20', status: 'active' },
    { id: 1005, name: '孙七', phone: '13500135005', email: 'sunqi@example.com', level: '普通会员', points: 800, registerTime: '2023-05-15', lastLogin: '2024-05-16 11:45', status: 'active' },
    { id: 1006, name: '周八', phone: '13400134006', email: 'zhouba@example.com', level: '银卡会员', points: 5600, registerTime: '2023-06-20', lastLogin: '2024-05-15 15:30', status: 'active' },
    { id: 1007, name: '吴九', phone: '13300133007', email: 'wujiu@example.com', level: '金卡会员', points: 9200, registerTime: '2023-07-10', lastLogin: '2024-05-14 14:10', status: 'active' },
    { id: 1008, name: '郑十', phone: '13200132008', email: 'zhengshi@example.com', level: '钻石会员', points: 15800, registerTime: '2023-08-05', lastLogin: '2024-05-13 10:50', status: 'active' }
];

// 页面加载完成后初始化
window.addEventListener('DOMContentLoaded', () => {
    // 初始化表格
    initializeTable();
    
    // 初始化搜索和筛选
    initializeSearchFilters();
    
    // 初始化分页
    initializePagination();
});

// 初始化表格
function initializeTable() {
    const tableBody = document.querySelector('.data-table tbody');
    if (tableBody) {
        // 清空表格
        tableBody.innerHTML = '';
        
        // 渲染表格数据
        membersData.forEach(member => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${member.id}</td>
                <td>${member.name}</td>
                <td>${member.phone}</td>
                <td>${member.email}</td>
                <td>${member.level}</td>
                <td>${member.points}</td>
                <td>${member.registerTime}</td>
                <td>${member.lastLogin}</td>
                <td><span class="status ${member.status}">${member.status === 'active' ? '正常' : '禁用'}</span></td>
                <td>
                    <button class="btn btn-view" data-id="${member.id}">查看</button>
                    <button class="btn btn-edit" data-id="${member.id}">编辑</button>
                    <button class="btn btn-delete" data-id="${member.id}">删除</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }
}

// 初始化搜索和筛选
function initializeSearchFilters() {
    const searchInput = document.querySelector('.search-box input');
    const filterBtn = document.querySelector('.btn-filter');
    const resetBtn = document.querySelector('.btn-reset');
    
    // 搜索功能
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const searchTerm = searchInput.value.toLowerCase();
            // 这里可以实现搜索过滤逻辑
            console.log('搜索关键词:', searchTerm);
        });
    }
    
    // 筛选功能
    if (filterBtn) {
        filterBtn.addEventListener('click', () => {
            const levelFilter = document.querySelector('select[name="level"]').value;
            const registerTime = document.querySelector('input[name="registerTime"]').value;
            const statusFilter = document.querySelector('select[name="status"]').value;
            
            console.log('筛选条件:', { levelFilter, registerTime, statusFilter });
            // 这里可以实现筛选逻辑
        });
    }
    
    // 重置功能
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            document.querySelector('.search-box input').value = '';
            document.querySelector('select[name="level"]').value = '';
            document.querySelector('input[name="registerTime"]').value = '';
            document.querySelector('select[name="status"]').value = '';
            
            console.log('已重置筛选条件');
        });
    }
}

// 初始化分页
function initializePagination() {
    const pageButtons = document.querySelectorAll('.btn-page');
    const prevBtn = document.querySelector('.btn-prev');
    const nextBtn = document.querySelector('.btn-next');
    
    // 页码按钮点击事件
    pageButtons.forEach(button => {
        button.addEventListener('click', () => {
            // 移除所有按钮的active类
            pageButtons.forEach(btn => btn.classList.remove('active'));
            // 添加当前按钮的active类
            button.classList.add('active');
            
            console.log('跳转到页码:', button.textContent);
            // 这里可以实现分页逻辑
        });
    });
    
    // 上一页按钮
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            console.log('上一页');
            // 这里可以实现上一页逻辑
        });
    }
    
    // 下一页按钮
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            console.log('下一页');
            // 这里可以实现下一页逻辑
        });
    }
}

// 查看会员详情
function viewMemberDetails(memberId) {
    console.log('查看会员详情:', memberId);
    // 这里可以实现查看会员详情的逻辑
}

// 编辑会员信息
function editMember(memberId) {
    console.log('编辑会员信息:', memberId);
    // 这里可以实现编辑会员信息的逻辑
}

// 删除会员
function deleteMember(memberId) {
    console.log('删除会员:', memberId);
    // 这里可以实现删除会员的逻辑
}