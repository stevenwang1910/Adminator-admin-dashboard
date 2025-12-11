/**
 * 权限控制模块
 * 用于管理用户权限和访问控制
 */

class Auth {
  constructor() {
    // 初始化用户权限
    this.userRoles = this.getUserRoles();
  }

  /**
   * 获取用户角色
   * 这里可以从后端API获取，现在暂时模拟
   */
  getUserRoles() {
    // 从localStorage获取，或者从后端API获取
    const userRoles = localStorage.getItem('userRoles');
    // 开发环境默认使用editor角色
    return userRoles ? JSON.parse(userRoles) : ['editor'];
  }

  /**
   * 设置用户角色
   * @param {Array} roles - 用户角色列表
   */
  setUserRoles(roles) {
    this.userRoles = roles;
    localStorage.setItem('userRoles', JSON.stringify(roles));
  }

  /**
   * 检查用户是否有指定权限
   * @param {string} permission - 需要检查的权限
   * @returns {boolean} - 用户是否有该权限
   */
  hasPermission(permission) {
    // 空权限默认无权限
    if (!permission || typeof permission !== 'string') {
      return false;
    }
    // 管理员有所有权限
    if (this.userRoles.includes('admin')) {
      return true;
    }

    // 根据角色检查权限
    const rolePermissions = {
      'editor': ['survey:design', 'survey:preview', 'survey:analysis'],
      'viewer': ['survey:preview', 'survey:analysis'],
      'guest': []
    };

    // 检查用户角色是否有该权限
    for (const role of this.userRoles) {
      if (rolePermissions[role] && rolePermissions[role].includes(permission)) {
        return true;
      }
    }

    return false;
  }

  /**
   * 检查用户是否有指定角色
   * @param {string} role - 需要检查的角色
   * @returns {boolean} - 用户是否有该角色
   */
  hasRole(role) {
    return this.userRoles.includes(role);
  }

  /**
   * 检查用户是否已登录
   * @returns {boolean} - 用户是否已登录
   */
  isAuthenticated() {
    // 简单检查用户是否有角色
    return this.userRoles.length > 0 && !this.userRoles.includes('guest');
  }

  /**
   * 登录
   * @param {string} username - 用户名
   * @param {string} password - 密码
   * @returns {Promise} - 登录结果
   */
  login(username, password) {
    // 模拟登录请求
    return new Promise((resolve, reject) => {
      // 这里可以替换为实际的后端API请求
      setTimeout(() => {
        if (username === 'admin' && password === 'admin') {
          this.setUserRoles(['admin']);
          resolve({ success: true, roles: ['admin'] });
        } else if (username === 'editor' && password === 'editor') {
          this.setUserRoles(['editor']);
          resolve({ success: true, roles: ['editor'] });
        } else if (username === 'viewer' && password === 'viewer') {
          this.setUserRoles(['viewer']);
          resolve({ success: true, roles: ['viewer'] });
        } else {
          reject({ success: false, message: '用户名或密码错误' });
        }
      }, 1000);
    });
  }

  /**
   * 退出登录
   */
  logout() {
    this.setUserRoles(['guest']);
  }
}

// 创建单例实例
const auth = new Auth();

export default auth;