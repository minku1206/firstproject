document.addEventListener("DOMContentLoaded", function() {
  
  // --- 1. LOCAL STORAGE ACCESS SESSION SECURITY GUARDS ---
  const activeSessionToken = localStorage.getItem('activeSession');
  
  // Base default fallbacks defaults before an explicit login data profile exists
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
      console.log("Safe storage activity view parsing context exception trace.");
    }
  }

  // Paint dynamic user elements inside layout tracking blocks
  const topNameNode = document.getElementById('topName');
  const topEmailNode = document.getElementById('topEmail');
  const topAvatarNode = document.getElementById('topAvatar');

  if (topNameNode) topNameNode.textContent = userSessionData.name;
  if (topEmailNode) topEmailNode.textContent = userSessionData.email;
  if (topAvatarNode) topAvatarNode.textContent = userSessionData.avatarInitials;

  // --- 2. CAPTURE DOM CHECKBOXES & LOG STREAM WRAPPERS ---
  const emailNotificationsCheckbox = document.getElementById('emailNotifications');
  const securityAlertsCheckbox = document.getElementById('securityAlerts');

  // Load existing notice settings flags straight out of local configuration keys
  function hydrateNotificationToggles() {
    const savedNoticePrefs = localStorage.getItem('notificationPreferences');
    if (savedNoticePrefs) {
      try {
        const prefs = JSON.parse(savedNoticePrefs);
        if (emailNotificationsCheckbox) emailNotificationsCheckbox.checked = prefs.emailNotify;
        if (securityAlertsCheckbox) securityAlertsCheckbox.checked = prefs.securityAlert;
      } catch (err) {
        console.log("Checkbox synchronization criteria metrics exception logs.");
      }
    }
  }
  hydrateNotificationToggles();

  // --- 3. AUTO-SAVE ON TOGGLE 
  function autoSavePreferences() {
    const targetPrefsPayload = {
      emailNotify: emailNotificationsCheckbox ? emailNotificationsCheckbox.checked : true,
      securityAlert: securityAlertsCheckbox ? securityAlertsCheckbox.checked : true,
      savedAtTimestamp: new Date().toISOString()
    };
    localStorage.setItem('notificationPreferences', JSON.stringify(targetPrefsPayload));
  }

  if (emailNotificationsCheckbox) {
    emailNotificationsCheckbox.addEventListener('change', autoSavePreferences);
  }
  if (securityAlertsCheckbox) {
    securityAlertsCheckbox.addEventListener('change', autoSavePreferences);
  }

  // --- 4. LOGOUT CONTROL PIPELINE INTERCEPTOR BUTTON ---
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
      if (confirm("Are you sure you want to exit your active workspace session?")) {
        localStorage.removeItem('activeSession');
        window.location.href = 'login.html';
      }
    });
  }

  // --- 5. UNIFIED VISUAL SCHEMAS COLOR SWITCH SYNC ---
  function syncThemeState() {
    const currentSavedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentSavedTheme);
  }
  syncThemeState();
});
