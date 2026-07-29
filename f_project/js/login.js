function initGlobalThemeState() {
  const currentSavedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentSavedTheme);
}
initGlobalThemeState();

const loginForm = document.getElementById('loginForm');
const emailInput1 = document.getElementById('emailInput1');
const emailInput2 = document.getElementById('emailInput2');
const rememberMeCheckbox = document.getElementById('rememberMeCheckbox');

const emailError1 = document.getElementById('emailError1');
const emailError2 = document.getElementById('emailError2');
const globalErrorAlert = document.getElementById('globalErrorAlert');

loginForm.addEventListener('submit', function(e) {
  e.preventDefault();

  let validationHasErrors = false;
  emailError1.textContent = '';
  emailError2.textContent = '';
  emailInput1.classList.remove('input-error-border');
  emailInput2.classList.remove('input-error-border');
  globalErrorAlert.classList.add('hidden');

  const val1 = emailInput1.value.trim();
  const val2 = emailInput2.value.trim();

  if (!val1 || !val2) {
    validationHasErrors = true;
    
    if (!val1) {
      emailError1.textContent = 'This field cannot be left blank.';
      emailInput1.classList.add('input-error-border');
    }
    if (!val2) {
      emailError2.textContent = 'This field cannot be left blank.';
      emailInput2.classList.add('input-error-border');
    }

    globalErrorAlert.textContent = 'Error: All fields are required! Please fill up both boxes.';
    globalErrorAlert.classList.remove('hidden');
    
    alert('Error: All fields are required! Please fill up both boxes.');
    return;
  }

  const loginSessionPayload = {
    field1: val1,
    field2: val2,
    loginTimestamp: new Date().toISOString(),
    rememberMe: rememberMeCheckbox.checked
  };

  localStorage.setItem('activeSession', JSON.stringify(loginSessionPayload));
  
  alert('Success: Logging in securely. Redirecting to your dashboard overview...');
  window.location.href = 'overview.html';
});
