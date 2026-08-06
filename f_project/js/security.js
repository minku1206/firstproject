document.addEventListener("DOMContentLoaded", function() {
  
  const activeSessionToken = localStorage.getItem('activeSession');
  const usersJson = localStorage.getItem('allRegisteredUsers') || '[]';
  
  if (!activeSessionToken || usersJson === '[]') {
    alert("Access Denied: Please sign in to authenticate your user dashboard session.");
    window.location.href = 'login.html';
    return;
  }

  const parsedSession = JSON.parse(activeSessionToken);
  const usersList = JSON.parse(usersJson);
  const currentUser = usersList.find(user => user.email === parsedSession.email);

  if (!currentUser) {
    window.location.href = 'login.html';
    return;
  }
  
  const fullName = `${currentUser.firstName} ${currentUser.lastName}`;
  const avatarInitials = currentUser.firstName.charAt(0).toUpperCase() + currentUser.lastName.charAt(0).toUpperCase();

  const topNameNode = document.getElementById('topName');
  const topEmailNode = document.getElementById('topEmail');
  const topAvatarNode = document.getElementById('topAvatar');

  if (topNameNode) topNameNode.textContent = fullName;
  if (topEmailNode) topEmailNode.textContent = currentUser.email;
  if (topAvatarNode) topAvatarNode.textContent = avatarInitials;

  const securityForm = document.getElementById('securityForm');
  const currentPasswordInput = document.getElementById('currentPassword');
  const newPasswordInput = document.getElementById('newPassword');
  const confirmNewPasswordInput = document.getElementById('confirmNewPassword');
  const metaLastUpdatedSpan = document.getElementById('metaLastUpdated');

  function loadSecurityMetadata() {
    const passwordLastModified = localStorage.getItem(`passwordLastModified_${currentUser.email}`);
    if (passwordLastModified && metaLastUpdatedSpan) {
      metaLastUpdatedSpan.textContent = new Date(passwordLastModified).toLocaleDateString();
    }
  }
  loadSecurityMetadata();

  if (securityForm) {
    securityForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const curPass = currentPasswordInput.value.trim();
      const newPass = newPasswordInput.value.trim();
      const confPass = confirmNewPasswordInput.value.trim();

      if (!curPass || !newPass || !confPass) {
        alert("Security Violation: All fields are required!");
        return;
      }

      if (curPass !== currentUser.password) {
        alert("Security Constraint Error: Current password entry does not match our records.");
        return;
      }

      if (newPass.length < 6) {
        alert("Security Constraint Error: Password must be at least 6 characters long.");
        return;
      }

      if (newPass !== confPass) {
        alert("Security Grid Mismatch: New Passwords do not match!");
        return;
      }

      currentUser.password = newPass;
      localStorage.setItem('allRegisteredUsers', JSON.stringify(usersList));

      const currentTimestampString = new Date().toISOString();
      localStorage.setItem(`passwordLastModified_${currentUser.email}`, currentTimestampString);
      
      if (metaLastUpdatedSpan) metaLastUpdatedSpan.textContent = new Date(currentTimestampString).toLocaleDateString();
      
      securityForm.reset();
      alert("Success: Credentials updated successfully inside your user array account.");
    });
  }

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
      if (confirm("Are you sure you want to log out of your session?")) {
        localStorage.removeItem('activeSession');
        window.location.href = 'login.html';
      }
    });
  }

  function syncThemeState() {
    const currentSavedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentSavedTheme);
  }
  syncThemeState();
});
