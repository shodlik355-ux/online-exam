// ===== MAIN.JS — OnlineImtihon =====

// Toggle password visibility
function togglePw(id) {
  const inp = document.getElementById(id);
  inp.type = inp.type === 'password' ? 'text' : 'password';
}

// Simple "users" storage for demo
function getUsers() {
  return JSON.parse(localStorage.getItem('oi_users') || '[]');
}
function saveUsers(u) { localStorage.setItem('oi_users', JSON.stringify(u)); }

// LOGIN FORM
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('login').value.trim();
    const pw = document.getElementById('password').value;
    const msg = document.getElementById('loginMsg');
    // Demo: accept any non-empty login
    if (email && pw.length >= 4) {
      msg.style.color = '#059669';
      msg.textContent = '✅ Muvaffaqiyatli kirildi! Yo\'naltirilmoqda...';
      localStorage.setItem('oi_current', email);
      setTimeout(() => { window.location.href = 'dashboard.html'; }, 1200);
    } else {
      msg.style.color = '#dc2626';
      msg.textContent = '❌ Login yoki parol noto\'g\'ri!';
    }
  });
}

// REGISTER FORM
const registerForm = document.getElementById('registerForm');
if (registerForm) {
  registerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const pw1 = document.getElementById('regPw').value;
    const pw2 = document.getElementById('regPw2').value;
    const email = document.getElementById('regEmail').value.trim();
    const msg = document.getElementById('regMsg');
    if (pw1 !== pw2) {
      msg.style.color = '#dc2626';
      msg.textContent = '❌ Parollar mos kelmadi!';
      return;
    }
    if (pw1.length < 8) {
      msg.style.color = '#dc2626';
      msg.textContent = '❌ Parol kamida 8 belgidan iborat bo\'lsin!';
      return;
    }
    const users = getUsers();
    if (users.find(u => u.email === email)) {
      msg.style.color = '#dc2626';
      msg.textContent = '❌ Bu email allaqachon ro\'yxatdan o\'tgan!';
      return;
    }
    users.push({ email, pw: pw1, fname: document.getElementById('fname').value });
    saveUsers(users);
    msg.style.color = '#059669';
    msg.textContent = '✅ Muvaffaqiyatli ro\'yxatdan o\'tdingiz!';
    setTimeout(() => { window.location.href = 'login.html'; }, 1500);
  });
}

// Animate stats on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.2 });

document.querySelectorAll('.feature-card, .ds-card, .as-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  observer.observe(el);
});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.feature-card, .ds-card, .as-card').forEach((el, i) => {
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, i * 80 + 100);
  });
});
