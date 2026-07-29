document.addEventListener("DOMContentLoaded", function() {
  
  // --- 1. LOCAL STORAGE ACCESS SESSION SECURITY ---
  const activeSessionToken = localStorage.getItem('activeSession');
  
  let userSessionData = {
    email: 'demo@webtech.practice',
    name: 'Demo User',
    avatarInitials: 'DU'
  };

  if (activeSessionToken) {
    try {
      const parsedSession = JSON.parse(activeSessionToken);
      if (parsedSession && parsedSession.field1) {
        const inputString = parsedSession.field1.trim();
        userSessionData.email = inputString;
        
        if (inputString.includes('@')) {
          const derivedName = inputString.split('@')[0]; 
          userSessionData.name = derivedName;
          userSessionData.avatarInitials = derivedName.substring(0, 2).toUpperCase();
        } else {
          userSessionData.name = inputString;
          userSessionData.avatarInitials = inputString.substring(0, 2).toUpperCase();
        }
      } else if (parsedSession && parsedSession.email) {
        userSessionData.email = parsedSession.email;
        userSessionData.name = parsedSession.name || 'Demo User';
        userSessionData.avatarInitials = userSessionData.name.substring(0, 2).toUpperCase();
      }
    } catch (err) {
      console.log("Safe storage help support view parsing context exception.");
    }
  }

  
  const topNameNode = document.getElementById('topName');
  const topEmailNode = document.getElementById('topEmail');
  const topAvatarNode = document.getElementById('topAvatar');

  if (topNameNode) topNameNode.textContent = userSessionData.name;
  if (topEmailNode) topEmailNode.textContent = userSessionData.email;
  if (topAvatarNode) topAvatarNode.textContent = userSessionData.avatarInitials;

  // --- 2. LOGOUT INTERCEPTOR ---
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
      if (confirm("Are you sure you want to log out of your session?")) {
        localStorage.removeItem('activeSession');
        window.location.href = 'login.html';
      }
    });
  }

  // --- 3. THEME SYNC ---
  function syncThemeState() {
    const currentSavedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentSavedTheme);
  }
  syncThemeState();
});
