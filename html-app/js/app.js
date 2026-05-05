// ===== Main Application JavaScript =====

// Current User State
let currentUser = null;

// ===== Authentication Functions =====
function checkAuth() {
  const userStr = localStorage.getItem('currentUser');
  if (userStr) {
    currentUser = JSON.parse(userStr);
    return true;
  }
  return false;
}

function login(email, password) {
  const user = mockUsers.find(u => u.email === email && u.password === password);
  if (user) {
    currentUser = { ...user };
    delete currentUser.password;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    return { success: true, user: currentUser };
  }
  return { success: false, message: 'Email hoặc mật khẩu không chính xác' };
}

function logout() {
  currentUser = null;
  localStorage.removeItem('currentUser');
  window.location.href = 'index.html';
}

function changePassword(currentPassword, newPassword) {
  if (!currentUser) {
    return { success: false, message: 'Vui lòng đăng nhập' };
  }
  
  const user = mockUsers.find(u => u.id === currentUser.id);
  if (!user) {
    return { success: false, message: 'Không tìm thấy người dùng' };
  }
  
  if (user.password !== currentPassword) {
    return { success: false, message: 'Mật khẩu hiện tại không chính xác' };
  }
  
  if (newPassword.length < 6) {
    return { success: false, message: 'Mật khẩu mới phải có ít nhất 6 ký tự' };
  }
  
  // Update password
  user.password = newPassword;
  return { success: true, message: 'Đổi mật khẩu thành công' };
}

// Get current user helper
function getCurrentUser() {
  return currentUser;
}

// ===== UI Helper Functions =====
function showToast(message, type = 'success') {
  const container = document.getElementById('toastContainer') || document.getElementById('toast-container') || createToastContainer();
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      ${type === 'success' ? '<path d="M20 6L9 17l-5-5"/>' : 
        type === 'error' ? '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>' :
        '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>'}
    </svg>
    <span>${message}</span>
  `;
  
  container.appendChild(toast);
  
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function createToastContainer() {
  const container = document.createElement('div');
  container.id = 'toast-container';
  container.className = 'toast-container';
  document.body.appendChild(container);
  return container;
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function toggleDropdown(dropdownId) {
  const dropdown = document.getElementById(dropdownId);
  if (dropdown) {
    dropdown.classList.toggle('active');
  }
}

function toggleUserDropdown() {
  toggleDropdown('userDropdown');
}

function updateUserInfo() {
  if (!currentUser) return;
  
  const userNameEl = document.getElementById('userName');
  const userRoleEl = document.getElementById('userRole');
  const userAvatarEl = document.getElementById('userAvatar');
  const dropdownUserName = document.getElementById('dropdownUserName');
  const dropdownUserEmail = document.getElementById('dropdownUserEmail');
  
  if (userNameEl) userNameEl.textContent = currentUser.name;
  if (userRoleEl) userRoleEl.textContent = roleConfig[currentUser.role]?.label || currentUser.role;
  if (userAvatarEl) userAvatarEl.textContent = getInitials(currentUser.name);
  if (dropdownUserName) dropdownUserName.textContent = currentUser.name;
  if (dropdownUserEmail) dropdownUserEmail.textContent = currentUser.email;
}

// Toggle mobile menu
function toggleMobileMenu() {
  const navMenu = document.getElementById('navMenu');
  if (navMenu) {
    navMenu.classList.toggle('active');
  }
}

// Close dropdowns when clicking outside
document.addEventListener('click', function(e) {
  if (!e.target.closest('.dropdown')) {
    document.querySelectorAll('.dropdown-menu.active').forEach(menu => {
      menu.classList.remove('active');
    });
  }
});

// ===== Sidebar Functions =====
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const mainContent = document.getElementById('main-content');
  
  if (sidebar) {
    sidebar.classList.toggle('collapsed');
  }
  if (mainContent) {
    mainContent.classList.toggle('sidebar-collapsed');
  }
  
  // Save state
  localStorage.setItem('sidebarCollapsed', sidebar.classList.contains('collapsed'));
}

function toggleSubmenu(submenuId) {
  const submenu = document.getElementById(submenuId);
  if (submenu) {
    submenu.classList.toggle('open');
  }
}

function initSidebar() {
  // Restore sidebar state
  const isCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
  if (isCollapsed) {
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('main-content');
    if (sidebar) sidebar.classList.add('collapsed');
    if (mainContent) mainContent.classList.add('sidebar-collapsed');
  }
  
  // Set active nav item based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'dashboard.html';
  document.querySelectorAll('.nav-item').forEach(item => {
    if (item.getAttribute('href') === currentPage) {
      item.classList.add('active');
    }
  });
  
  // Update user info in sidebar
  if (currentUser) {
    const userNameEl = document.getElementById('user-name');
    const userRoleEl = document.getElementById('user-role');
    const userAvatarEl = document.getElementById('user-avatar');
    
    if (userNameEl) userNameEl.textContent = currentUser.name;
    if (userRoleEl) userRoleEl.textContent = roleConfig[currentUser.role]?.label || currentUser.role;
    if (userAvatarEl) userAvatarEl.textContent = getInitials(currentUser.name);
  }
}

// ===== Utility Functions =====
function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('vi-VN', { 
    day: '2-digit', 
    month: '2-digit', 
    year: 'numeric' 
  });
}

function formatDateTime(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleString('vi-VN', { 
    day: '2-digit', 
    month: '2-digit', 
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('vi-VN', { 
    style: 'currency', 
    currency: 'VND' 
  }).format(amount);
}

function formatNumber(num) {
  return new Intl.NumberFormat('vi-VN').format(num);
}

function getBadgeHtml(config, key) {
  const item = config[key];
  if (!item) return `<span class="badge badge-secondary">${key}</span>`;
  return `<span class="badge ${item.color}">${item.label}</span>`;
}

// ===== Filter Functions =====
function filterTable(tableId, searchInput, filters = {}) {
  const table = document.getElementById(tableId);
  if (!table) return;
  
  const rows = table.querySelectorAll('tbody tr');
  const searchTerm = searchInput?.toLowerCase() || '';
  
  rows.forEach(row => {
    const text = row.textContent.toLowerCase();
    const matchesSearch = !searchTerm || text.includes(searchTerm);
    
    let matchesFilters = true;
    Object.keys(filters).forEach(key => {
      const filterValue = filters[key];
      if (filterValue && filterValue !== 'all') {
        const cellValue = row.getAttribute(`data-${key}`);
        if (cellValue !== filterValue) {
          matchesFilters = false;
        }
      }
    });
    
    row.style.display = matchesSearch && matchesFilters ? '' : 'none';
  });
  
  updateTableCount(tableId);
}

function updateTableCount(tableId) {
  const table = document.getElementById(tableId);
  const countEl = document.getElementById(`${tableId}-count`);
  
  if (table && countEl) {
    const visibleRows = table.querySelectorAll('tbody tr:not([style*="display: none"])').length;
    countEl.textContent = visibleRows;
  }
}

// ===== Tab Functions =====
function initTabs() {
  document.querySelectorAll('.tab-item').forEach(tab => {
    tab.addEventListener('click', function() {
      const tabGroup = this.closest('.tabs');
      const targetId = this.getAttribute('data-tab');
      
      // Update active tab
      tabGroup.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      
      // Show target content
      const container = tabGroup.parentElement;
      container.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
      });
      
      const targetContent = document.getElementById(targetId);
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });
}

// ===== Permission Check =====
function hasPermission(permission) {
  if (!currentUser) return false;
  
  const permissions = {
    admin: ['all'],
    manager: ['view_all', 'manage_equipment', 'manage_supplies', 'manage_maintenance', 'process_requests', 'view_reports'],
    technician: ['view_equipment', 'view_supplies', 'perform_maintenance', 'view_requests'],
    user: ['view_equipment', 'view_supplies', 'create_requests']
  };
  
  const userPermissions = permissions[currentUser.role] || [];
  return userPermissions.includes('all') || userPermissions.includes(permission);
}

// ===== Chart Helpers =====
function createSimpleBarChart(canvasId, labels, data, colors) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const maxValue = Math.max(...data);
  const padding = 40;
  const barWidth = (canvas.width - padding * 2) / labels.length - 10;
  
  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Draw bars
  data.forEach((value, index) => {
    const barHeight = (value / maxValue) * (canvas.height - padding * 2);
    const x = padding + index * (barWidth + 10);
    const y = canvas.height - padding - barHeight;
    
    ctx.fillStyle = colors[index] || '#2563eb';
    ctx.fillRect(x, y, barWidth, barHeight);
    
    // Draw label
    ctx.fillStyle = '#64748b';
    ctx.font = '12px Inter';
    ctx.textAlign = 'center';
    ctx.fillText(labels[index], x + barWidth / 2, canvas.height - 10);
    
    // Draw value
    ctx.fillStyle = '#0f172a';
    ctx.fillText(value.toString(), x + barWidth / 2, y - 5);
  });
}

function createSimplePieChart(canvasId, labels, data, colors) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const radius = Math.min(centerX, centerY) - 20;
  
  const total = data.reduce((sum, val) => sum + val, 0);
  let startAngle = -Math.PI / 2;
  
  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Draw slices
  data.forEach((value, index) => {
    const sliceAngle = (value / total) * 2 * Math.PI;
    
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle);
    ctx.closePath();
    
    ctx.fillStyle = colors[index] || '#2563eb';
    ctx.fill();
    
    startAngle += sliceAngle;
  });
  
  // Draw center circle for donut effect
  ctx.beginPath();
  ctx.arc(centerX, centerY, radius * 0.6, 0, 2 * Math.PI);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  
  // Draw total in center
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 24px Inter';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(total.toString(), centerX, centerY);
}

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', function() {
  // Check if on login page
  const isLoginPage = window.location.pathname.includes('index.html') || 
                      window.location.pathname.endsWith('/') ||
                      window.location.pathname.endsWith('/html-app/');
  
  if (!isLoginPage) {
    // Check authentication
    if (!checkAuth()) {
      window.location.href = 'index.html';
      return;
    }
    
    // Initialize sidebar
    initSidebar();
  }
  
  // Initialize tabs
  initTabs();
  
  // Initialize modals - close on overlay click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', function(e) {
      if (e.target === this) {
        this.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });
  
  // Initialize search inputs
  document.querySelectorAll('[data-search-table]').forEach(input => {
    input.addEventListener('input', function() {
      const tableId = this.getAttribute('data-search-table');
      filterTable(tableId, this.value);
    });
  });
});

// ===== Export for global use =====
window.app = {
  login,
  logout,
  changePassword,
  checkAuth,
  currentUser: () => currentUser,
  showToast,
  openModal,
  closeModal,
  toggleDropdown,
  toggleSidebar,
  toggleSubmenu,
  filterTable,
  hasPermission,
  formatDate,
  formatDateTime,
  formatCurrency,
  formatNumber,
  getInitials,
  getBadgeHtml,
  createSimpleBarChart,
  createSimplePieChart
};
