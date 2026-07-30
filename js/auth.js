// Authentication system using localStorage

// Initialize default admin user if not exists
if (!localStorage.getItem('dlhs-users')) {
  const defaultUsers = [
    {
      id: 1,
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@dlhs.edu.ng',
      password: 'admin123', // In real app, hash this
      role: 'admin',
      approved: true,
      createdAt: new Date().toISOString()
    }
  ];
  localStorage.setItem('dlhs-users', JSON.stringify(defaultUsers));
}

// Get current user
function getCurrentUser() {
  const user = localStorage.getItem('dlhs-current-user');
  return user ? JSON.parse(user) : null;
}

// Set current user
function setCurrentUser(user) {
  localStorage.setItem('dlhs-current-user', JSON.stringify(user));
}

// Logout
function logout() {
  localStorage.removeItem('dlhs-current-user');
  window.location.href = 'login.html';
}

// Check if user has required role
function hasRole(requiredRole) {
  const user = getCurrentUser();
  if (!user) return false;

  if (requiredRole === 'admin') return user.role === 'admin';
  if (requiredRole === 'educator') return user.role === 'admin' || user.role === 'educator';
  if (requiredRole === 'student') return user.role === 'admin' || user.role === 'educator' || user.role === 'student';

  return false;
}

// Check if user is logged in and redirect appropriately
function checkAuth() {
  const user = getCurrentUser();
  const currentPath = window.location.pathname;

  // Public pages that don't require login
  const publicPages = ['/login.html', '/register.html', '/index.html', '/'];

  if (!user) {
    // If not logged in and not on public page, redirect to login
    if (!publicPages.some(page => currentPath.endsWith(page))) {
      window.location.href = 'login.html';
    }
    return;
  }

  // If logged in but on login/register page, redirect to dashboard
  if (currentPath.endsWith('/login.html') || currentPath.endsWith('/register.html')) {
    redirectToDashboard(user.role);
    return;
  }

  // Check role-based access
  if (currentPath.includes('dashboard-admin.html') && !hasRole('admin')) {
    redirectToDashboard(user.role);
    return;
  }

  if (currentPath.includes('admin-upload.html') && !hasRole('educator')) {
    redirectToDashboard(user.role);
    return;
  }

  if (currentPath.includes('dashboard-educator.html') && !hasRole('educator')) {
    redirectToDashboard(user.role);
    return;
  }

  if (currentPath.includes('dashboard-student.html') && !hasRole('student')) {
    redirectToDashboard(user.role);
    return;
  }
}

// Redirect to role-specific dashboard
function redirectToDashboard(role) {
  switch (role) {
    case 'student':
      window.location.href = 'dashboard-student.html';
      break;
    case 'educator':
      window.location.href = 'dashboard-educator.html';
      break;
    case 'admin':
      window.location.href = 'dashboard-admin.html';
      break;
    default:
      window.location.href = 'dashboard-student.html';
  }
}

// Handle login
function handleLogin(event) {
  event.preventDefault();

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const errorDiv = document.getElementById('error-message');

  const users = JSON.parse(localStorage.getItem('dlhs-users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    errorDiv.textContent = 'Invalid email or password';
    errorDiv.classList.remove('hidden');
    return;
  }

  if (!user.approved) {
    errorDiv.textContent = 'Your account is pending approval by admin';
    errorDiv.classList.remove('hidden');
    return;
  }

  setCurrentUser(user);
  redirectToDashboard(user.role);
}

// Handle register
function handleRegister(event) {
  event.preventDefault();

  const firstName = document.getElementById('firstName').value;
  const lastName = document.getElementById('lastName').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const role = document.getElementById('role').value;
  const successDiv = document.getElementById('success-message');
  const errorDiv = document.getElementById('error-message');

  const users = JSON.parse(localStorage.getItem('dlhs-users') || '[]');

  // Check if email already exists
  if (users.some(u => u.email === email)) {
    errorDiv.textContent = 'Email already registered';
    errorDiv.classList.remove('hidden');
    successDiv.classList.add('hidden');
    return;
  }

  const newUser = {
    id: Date.now(),
    firstName,
    lastName,
    email,
    password, // In real app, hash this
    role,
    approved: false,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  localStorage.setItem('dlhs-users', JSON.stringify(users));

  successDiv.classList.remove('hidden');
  errorDiv.classList.add('hidden');

  // Clear form
  event.target.reset();
}

// Initialize auth check on page load
document.addEventListener('DOMContentLoaded', checkAuth);