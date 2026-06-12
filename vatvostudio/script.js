// Chuyển đổi giao diện sáng / tối
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;

const savedTheme = localStorage.getItem('vvs-theme');
if (savedTheme) root.dataset.theme = savedTheme;

themeToggle.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  localStorage.setItem('vvs-theme', next);
});

// Menu di động
const navBurger = document.getElementById('navBurger');
const navLinks = document.getElementById('navLinks');

navBurger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Nút lưu bài viết
document.querySelectorAll('.save-btn').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    btn.classList.toggle('saved');
  });
});
