function initGlobalThemeState() {
  const currentSavedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentSavedTheme);
}
initGlobalThemeState();

const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('emailInput');
const passwordInput = document.getElementById('passwordInput');
const rememberMeCheckbox = document.getElementById('rememberMeCheckbox');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const globalErrorAlert = document.getElementById('globalErrorAlert');

loginForm.addEventListener('submit', function(e) {
  e.preventDefault(); 

  emailError.textContent = '';
  passwordError.textContent = '';
  emailInput.classList.remove('input-error-border');
  passwordInput.classList.remove('input-error-border');
  globalErrorAlert.classList.add('hidden');

  const emailVal = emailInput.value.trim().toLowerCase();
  const passwordVal = passwordInput.value.trim();

  if (!emailVal || !passwordVal) {
    if (!emailVal) {
      emailError.textContent = 'This field cannot be left blank.';
      emailInput.classList.add('input-error-border');
    }
    if (!passwordVal) {
      passwordError.textContent = 'This field cannot be left blank.';
      passwordInput.classList.add('input-error-border');
    }
    globalErrorAlert.textContent = 'Error:Please fill up both boxes.';
    globalErrorAlert.classList.remove('hidden');
    alert('Error: All fields are required to fill! Please fill up both boxes.');
    return;
  }

  const usersJson = localStorage.getItem('allRegisteredUsers') || '[]';
  const usersList = JSON.parse(usersJson);

  
  const matchedUser = usersList.find(user => user.email === emailVal && user.password === passwordVal);
  
  if (!matchedUser) {
    globalErrorAlert.textContent = 'Failed: Invalid email address or password.';
    globalErrorAlert.classList.remove('hidden');
    emailInput.classList.add('input-error-border');
    passwordInput.classList.add('input-error-border');
    alert('Failed: Invalid email address or password.');
    return;
  }

  const loginSessionPayload = {
    email: matchedUser.email,
    loginTimestamp: new Date().toISOString(),
    rememberMe: rememberMeCheckbox.checked
  };

  localStorage.setItem('activeSession', JSON.stringify(loginSessionPayload));
  
  alert('Success: Logging in successfully done.');
  window.location.href = 'overview.html';
});
