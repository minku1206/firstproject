// Sync and configure user selection dark/light theme state settings
function initGlobalThemeState() {
  const currentSavedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentSavedTheme);
}
initGlobalThemeState();

// Capture form fields components data vectors
const signupForm = document.getElementById('signupForm');
const firstNameInput = document.getElementById('firstNameInput');
const lastNameInput = document.getElementById('lastNameInput');
const emailInput = document.getElementById('emailInput');
const passwordInput = document.getElementById('passwordInput');
const confirmPasswordInput = document.getElementById('confirmPasswordInput');
const termsCheckbox = document.getElementById('termsCheckbox');

// Capture separate inline validation element block hooks
const globalErrorAlert = document.getElementById('globalErrorAlert');

signupForm.addEventListener('submit', function(e) {
  e.preventDefault(); // Intercept default browser page refreshes

  // Reset active state borders and error boxes
  let structuralErrorsExist = false;
  globalErrorAlert.classList.add('hidden');
  
  const inputsList = [firstNameInput, lastNameInput, emailInput, passwordInput, confirmPasswordInput];
  inputsList.forEach(input => input.classList.remove('input-error-border'));

  // 1. Requirement verification check: Ensure no fields are left blank
  for (let input of inputsList) {
    if (!input.value.trim()) {
      structuralErrorsExist = true;
      input.classList.add('input-error-border');
    }
  }

  if (structuralErrorsExist) {
    globalErrorAlert.textContent = 'Error: All fields are required! Please populate all input boxes.';
    globalErrorAlert.classList.remove('hidden');
    alert('Error: All fields are required! Please populate all input boxes.');
    return;
  }

  // 2. Syntax validation checks
  const emailVal = emailInput.value.trim();
  const passVal = passwordInput.value.trim();
  const confirmPassVal = confirmPasswordInput.value.trim();

  // Validate generic format structure of email
  const emailRegexPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegexPattern.test(emailVal)) {
    emailInput.classList.add('input-error-border');
    alert('Form Submission Rejected: Please enter a valid layout email structure.');
    return;
  }

  // Verify minimal character constraints
  if (passVal.length < 8) {
    passwordInput.classList.add('input-error-border');
    alert('Form Submission Rejected: Passwords require at least 8 characters matching rules.');
    return;
  }

  // Verify fields values matching constraints
  if (passVal !== confirmPassVal) {
    passwordInput.classList.add('input-error-border');
    confirmPasswordInput.classList.add('input-error-border');
    alert('Form Submission Rejected: Passwords do not match! Verify values inside boxes.');
    return;
  }

  // Verify legally required confirmation agreements are toggled
  if (!termsCheckbox.checked) {
    alert('Form Submission Rejected: You must agree to the Terms of Service settings.');
    return;
  }

  // 3. Data pipeline operations phase: Save structural object configuration payload back into storage
  const registrationPayload = {
    firstName: firstNameInput.value.trim(),
    lastName: lastNameInput.value.trim(),
    email: emailVal,
    password: passVal,
    signupTimestamp: new Date().toISOString()
  };

  // Convert payload values into string data and set permanent record within browser window frames
  localStorage.setItem('registeredUser', JSON.stringify(registrationPayload));

  // Navigate user securely backward toward login configuration loop
  alert('Success: Account created successfully! Redirecting you to login details...');
  window.location.href = 'login.html';
});
