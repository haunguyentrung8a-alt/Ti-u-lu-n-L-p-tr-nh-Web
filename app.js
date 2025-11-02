// Cuộn mượt khi nhấn liên kết
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});

// Dark Mode Toggle
const toggle = document.getElementById('darkModeToggle');
toggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
});

window.addEventListener('load', () => {
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
  }
});

// Ẩn / Hiện thanh điều hướng khi cuộn
let lastScroll = 0;
const navbar = document.querySelector('nav');
window.addEventListener('scroll', () => {
  const currentScroll = window.pageYOffset;
  navbar.style.top = (currentScroll > lastScroll) ? '-60px' : '0';
  lastScroll = currentScroll;
});

// Countdown đến hạn nộp hồ sơ
const countDownDate = new Date("2025-12-31T23:59:59").getTime();
const countdownEl = document.getElementById("countdown");
setInterval(() => {
  const now = new Date().getTime();
  const distance = countDownDate - now;
  if (distance < 0) {
    countdownEl.textContent = "Đã hết hạn nộp hồ sơ!";
    return;
  }
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);
  countdownEl.textContent = `${days} ngày ${hours} giờ ${minutes} phút ${seconds} giây`;
}, 1000);

// Xử lý gửi form
const form = document.getElementById('applyForm');
form.addEventListener('submit', e => {
  e.preventDefault();
  alert("Cảm ơn bạn đã đăng ký! Nhà trường sẽ liên hệ sớm nhất.");
  form.reset();
});
