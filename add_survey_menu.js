const fs = require('fs');
const path = require('path');

const srcDir = '/Users/steven/work/trae-test/admin/03/src';
const files = [
  'index.html',
  'email.html',
  'compose.html',
  'calendar.html',
  'chat.html',
  'charts.html',
  'forms.html',
  'ui.html',
  'basic-table.html',
  'datatable.html',
  'google-maps.html',
  'vector-maps.html',
  'blank.html',
  '404.html',
  '500.html',
  'signin.html',
  'signup.html',
  'buttons.html'
];

const menuItem = `            <li class="nav-item">
              <a class='sidebar-link' href="survey.html">
                <span class="icon-holder">
                  <i class="c-green-500 ti-list"></i>
                </span>
                <span class="title">调查问卷</span>
              </a>
            </li>`;

const insertAfter = '<li class="nav-item dropdown">\n              <a class="dropdown-toggle" href="javascript:void(0);">\n                <span class="icon-holder">\n                    <i class="c-purple-500 ti-map"></i>\n                  </span>\n                <span class="title">Maps</span>\n                <span class="arrow">\n                    <i class="ti-angle-right"></i>\n                  </span>\n              </a>\n              <ul class="dropdown-menu">\n                <li>\n                  <a href="google-maps.html">Google Map</a>\n                </li>\n                <li>\n                  <a href="vector-maps.html">Vector Map</a>\n                </li>\n              </ul>\n            </li>';

files.forEach(file => {
  const filePath = path.join(srcDir, file);
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      console.error(`读取文件 ${file} 时出错:`, err);
      return;
    }
    
    // 检查是否已经存在调查问卷菜单
    if (data.includes('调查问卷')) {
      console.log(`文件 ${file} 已包含调查问卷菜单，跳过。`);
      return;
    }
    
    // 插入菜单
    const newData = data.replace(insertAfter, insertAfter + '\n' + menuItem);
    
    fs.writeFile(filePath, newData, 'utf8', (err) => {
      if (err) {
        console.error(`写入文件 ${file} 时出错:`, err);
        return;
      }
      console.log(`文件 ${file} 已成功添加调查问卷菜单。`);
    });
  });
});