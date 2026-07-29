document.addEventListener("DOMContentLoaded", function() {
  
  // 1. Session status check configurations handles
  const sessionDataJson = localStorage.getItem('activeSession');
  
  // Rule Check Constraints: Fallback directly to 'DU' and 'Demo User' before explicit logins exist
  let currentUserSession = {
    email: 'demo@webtech.practice',
    name: 'Demo User',
    avatarInitials: 'DU'
  };

  if (sessionDataJson) {
    try {
      const parsedSession = JSON.parse(sessionDataJson);
      
      // Dynamic profile values mapping from multi-field forms inputs payloads
      if (parsedSession && parsedSession.field1) {
        const inputString = parsedSession.field1.trim();
        currentUserSession.email = inputString;
        
        if (inputString.includes('@')) {
          const derivedName = inputString.split('@')[0];
          currentUserSession.name = derivedName;
          currentUserSession.avatarInitials = derivedName.substring(0, 2).toUpperCase();
        } else {
          currentUserSession.name = inputString;
          currentUserSession.avatarInitials = inputString.substring(0, 2).toUpperCase();
        }
      } else if (parsedSession && parsedSession.email) {
        currentUserSession.email = parsedSession.email.trim();
        currentUserSession.name = parsedSession.name || 'Demo User';
        currentUserSession.avatarInitials = currentUserSession.name.substring(0, 2).toUpperCase();
      }
    } catch (err) {
      console.log("Safe storage parse routines log exceptions loops.");
    }
  }

  // Identify layout elements text nodes selectors
  const topNameNode = document.getElementById('topName');
  const topEmailNode = document.getElementById('topEmail');
  const welcomeGreetingNode = document.getElementById('welcomeGreetingText');
  const topAvatarNode = document.getElementById('topAvatar');

  // Inject computed dynamic payload values directly into view states layers
  if (topNameNode) topNameNode.textContent = currentUserSession.name;
  if (topEmailNode) topEmailNode.textContent = currentUserSession.email;
  if (welcomeGreetingNode) welcomeGreetingNode.textContent = `Welcome back, ${currentUserSession.name}`;
  if (topAvatarNode) topAvatarNode.textContent = currentUserSession.avatarInitials;

  // 2. Unbind authorization session states triggers when clicking Sign out
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
      if (confirm("Are you sure you want to log out of your session?")) {
        localStorage.removeItem('activeSession');
        alert("Session cleared safely. Returning to login screen layout.");
        window.location.href = 'login.html';
      }
    });
  }

  // 3. Keep global visualization coloring theme synchronized via localStorage
  function syncThemeState() {
    const currentSavedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentSavedTheme);
  }
  syncThemeState();
});
