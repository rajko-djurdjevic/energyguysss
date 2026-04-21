function toggleMobile() {
  document.getElementById('mobileMenu').classList.toggle('active');
}
function closeMobile() {
  document.getElementById('mobileMenu').classList.remove('active');
}
function logout() {
  // Supabase logout handled in app.js
  window.location.href = 'login.html';
}