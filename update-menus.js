const fs = require('fs');
const path = require('path');

// 要添加的会员管理菜单HTML
const memberMenu = `            <li class="nav-item">
              <a class='sidebar-link' href="members.html">
                <span class="icon-holder">
                  <i class="c-green-500 ti-user"></i>
                </span>
                <span class="title">会员管理</span>
              </a>
            </li>`;

// 要查找的Tables菜单结束标记
const tablesMenuEnd = `            </li>`;

// 读取src目录下的所有HTML文件
fs.readdirSync('/Users/steven/work/trae-test/admin/02/src').forEach(file => {
    if (file.endsWith('.html')) {
        const filePath = path.join('/Users/steven/work/trae-test/admin/02/src', file);
        let content = fs.readFileSync(filePath, 'utf8');
        
        // 检查是否已经包含会员管理菜单
        if (!content.includes('会员管理')) {
            // 在Tables菜单后添加会员管理菜单
            const tablesMenuEnd = '            </li>\n            <li class="nav-item dropdown">\n              <a class="dropdown-toggle" href="javascript:void(0);">\n                <span class="icon-holder">\n                    <i class="c-purple-500 ti-map"></i>\n                  </span>\n                <span class="title">Maps</span>';
            if (content.includes(tablesMenuEnd)) {
                content = content.replace(tablesMenuEnd, memberMenu + '\n' + tablesMenuEnd);
                fs.writeFileSync(filePath, content, 'utf8');
                console.log(`已更新 ${file} 的菜单`);
            }
        } else {
            console.log(`${file} 已包含会员管理菜单，无需更新`);
        }
    }
});