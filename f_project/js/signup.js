function initGlobalThemeState() {
  const currentSavedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentSavedTheme);
}
initGlobalThemeState();

const signupForm = document.getElementById('signupForm');
const firstNameInput = document.getElementById('firstNameInput');
const lastNameInput = document.getElementById('lastNameInput');
const emailInput = document.getElementById('emailInput');
const passwordInput = document.getElementById('passwordInput');
const confirmPasswordInput = document.getElementById('confirmPasswordInput');
const termsCheckbox = document.getElementById('termsCheckbox');
const globalErrorAlert = document.getElementById('globalErrorAlert');

signupForm.addEventListener('submit', function(e) {
  e.preventDefault();

  let structuralErrorsExist = false;
  globalErrorAlert.classList.add('hidden');
  
  const inputsList = [firstNameInput, lastNameInput, emailInput, passwordInput, confirmPasswordInput];
  inputsList.forEach(input => input.classList.remove('input-error-border'));

  for (let input of inputsList) {
    if (!input.value.trim()) {
      structuralErrorsExist = true;
      input.classList.add('input-error-border');
    }
  }

  if (structuralErrorsExist) {
    globalErrorAlert.textContent = 'Error: All fields are required to fill';
    globalErrorAlert.classList.remove('hidden');
    alert('Error: All fields are required to fill');
    return;
  }

  const emailVal = emailInput.value.trim().toLowerCase();
  const passVal = passwordInput.value.trim();
  const confirmPassVal = confirmPasswordInput.value.trim();

  const emailRegexPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegexPattern.test(emailVal)) {
    emailInput.classList.add('input-error-border');
    alert('Form Submission Rejected: Please enter a valid email. ');
    return;
  }

  if (passVal.length < 8) {
    passwordInput.classList.add('input-error-border');
    alert('Form Submission Rejected: Passwords require at least 8 characters.');
    return;
  }

  const passwordComplexityRegex = /^(?=.*[A-Za-z])(?=.*\d).+$/;
  if (!passwordComplexityRegex.test(passVal)) {
    passwordInput.classList.add('input-error-border');
    alert('Form Submission Rejected: Password must contain both at least one letter and one number.');
    return;
  }

  if (passVal !== confirmPassVal) {
    passwordInput.classList.add('input-error-border');
    confirmPasswordInput.classList.add('input-error-border');
    alert('Form Submission Rejected: Passwords do not match!');
    return;
  }

  if (!termsCheckbox.checked) {
    alert('Form Submission Rejected: You must agree to the Terms of Service.');
    return;
  }

  // --- MULTIPLE USERS ARRAY LOGIC ---
  const usersJson = localStorage.getItem('allRegisteredUsers') || '[]';
  const usersList = JSON.parse(usersJson);

  const userExists = usersList.some(user => user.email === emailVal);
  if (userExists) {
    emailInput.classList.add('input-error-border');
    alert('Error: This email address is already registered!');
    return;
  }

  const registrationPayload = {
    firstName: firstNameInput.value.trim(),
    lastName: lastNameInput.value.trim(),
    email: emailVal,
    password: passVal,
    signupTimestamp: new Date().toISOString()
  };

  usersList.push(registrationPayload);
  localStorage.setItem('allRegisteredUsers', JSON.stringify(usersList));

  alert('Success: Account created successfully!');
  window.location.href = 'login.html';
});
