document.addEventListener("DOMContentLoaded", function() {
  
  const sessionDataJson = localStorage.getItem('activeSession');
  const usersJson = localStorage.getItem('allRegisteredUsers') || '[]';
  
  if (!sessionDataJson || usersJson === '[]') {
    alert("Please sign in  your user dashboard");
    window.location.href = 'login.html';
    return;
  }

  const parsedSession = JSON.parse(sessionDataJson);
  const usersList = JSON.parse(usersJson);

  const currentUser = usersList.find(user => user.email === parsedSession.email);

  if (!currentUser) {
    alert("User mismatch. Please log in again.");
    window.location.href = 'login.html';
    return;
  }

  const fullName = `${currentUser.firstName} ${currentUser.lastName}`;
  const firstInitial = currentUser.firstName.charAt(0).toUpperCase();
  const lastInitial = currentUser.lastName.charAt(0).toUpperCase();
  const avatarInitials = firstInitial + lastInitial;

  const topNameNode = document.getElementById('topName');
  const topEmailNode = document.getElementById('topEmail');
  const welcomeGreetingNode = document.getElementById('welcomeGreetingText');
  const topAvatarNode = document.getElementById('topAvatar');

  if (topNameNode) topNameNode.textContent = fullName;
  if (topEmailNode) topEmailNode.textContent = currentUser.email;
  if (welcomeGreetingNode) welcomeGreetingNode.textContent = `Welcome back, ${fullName}`;
  if (topAvatarNode) topAvatarNode.textContent = avatarInitials;

  // Sign out Button Logic
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
      if (confirm("Are you sure you want to log out")) {
        localStorage.removeItem('activeSession');
        alert("Session cleared safely.");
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
