function toggleVisibility(fieldId, btn) {
  const input = document.getElementById(fieldId);
  const hidden = input.type === 'password';
  input.type = hidden ? 'text' : 'password';
  btn.textContent = hidden ? 'hide' : 'show';
}

function showFieldError(fieldId, show) {
  document.getElementById(fieldId).classList.toggle('error', show);
  document.getElementById(fieldId + '-error').classList.toggle('visible', show);
}

function checkFields(errors) {
  for (const [fieldId, hasError] of Object.entries(errors)) {
    showFieldError(fieldId, hasError);
  }
  return !Object.values(errors).some(Boolean);
}

function showAlert(message, type, boxId = 'alert-box') {
  const box = document.getElementById(boxId);
  box.textContent = message;
  box.className = 'alert ' + type;
}

function isJsuEmail(email) {
  return /^j00\d+@students\.jsums\.edu$/i.test(email);
}

function getUsers() {
  return JSON.parse(localStorage.getItem('tigerbites_users') || '[]');
}

function findUserIndexByEmail(users, email) {
  return users.findIndex(u => u.email && u.email.toLowerCase() === email.toLowerCase());
}
