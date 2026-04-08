const loginForm = document.getElementById('loginForm');
const logoutBtn = document.getElementById('logoutBtn');

function getCurrentUser() {
  return JSON.parse(localStorage.getItem('dp_currentUser') || 'null');
}

function requireAuth() {
  if (window.location.pathname.endsWith('dashboard.html') && !getCurrentUser()) {
    window.location.href = 'login.html';
  }
}

if (loginForm) {
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const users = DP.get('users');
    const user = users.find((item) => item.email === email && item.password === password);
    const message = document.getElementById('loginMessage');

    if (!user) {
      message.textContent = 'Invalid email or password.';
      message.style.color = '#c65252';
      return;
    }

    localStorage.setItem('dp_currentUser', JSON.stringify(user));
    message.textContent = 'Login successful. Redirecting...';
    window.location.href = 'dashboard.html';
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('dp_currentUser');
    window.location.href = 'login.html';
  });
}

requireAuth();
