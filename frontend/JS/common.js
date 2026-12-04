const API = 'http://localhost:3000/api';

// সংরক্ষিত theme (light বা dark) চালু করা
try {
  document.documentElement.setAttribute('data-theme', localStorage.getItem('theme') || 'light');
} catch (e) {}

function toggleTheme() {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try { localStorage.setItem('theme', next); } catch (e) {}
}

function getUser() {
  try {
    return JSON.parse(localStorage.getItem('user'));
  } catch (e) {
    return null;
  }
}

function saveUser(user) {
  localStorage.setItem('user', JSON.stringify(user));
}

function logout() {
  localStorage.removeItem('user');
  window.location.href = 'index.html';
}

// user-এর লেখা সুরক্ষিতভাবে দেখানোর জন্য
function esc(text) {
  const div = document.createElement('div');
  div.textContent = text == null ? '' : text;
  return div.innerHTML;
}

function renderNavbar() {
  const user = getUser();
  let links = '<a href="index.html">Home</a>';

  if (user) {
    links += '<a href="watchlist.html">Watchlist</a>';
  }
  if (user && user.role === 'admin') {
    links += '<a href="admin.html">Admin</a>';
  }
  if (user) {
    links += `<span>Hi, ${esc(user.name)}</span><a href="#" onclick="logout()">Logout</a>`;
  } else {
    links += '<a href="login.html">Login / Register</a>';
  }
  links += '<button class="theme-btn" onclick="toggleTheme()" title="Dark / Light">🌙</button>';

  document.getElementById('navbar').innerHTML =
    `<div class="nav-inner"><h1>🎬 Movie Review System</h1><nav>${links}</nav></div>`;
}