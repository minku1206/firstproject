document.addEventListener("DOMContentLoaded", function() {
  
  // --- 1. LOCAL STORAGE ACCESS CONTROL CONTROL PROTOCOLS ---
  const activeSessionToken = localStorage.getItem('activeSession');
  
  // Rule verification baseline controls: Guest parameters fallbacks defaults mapping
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
          const derivedName = inputString.split('@');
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
      console.log("Safe storage security view parsing log loops execution trace.");
    }
  }

  // Paint dynamic user elements inside layout tracking blocks
  const topNameNode = document.getElementById('topName');
  const topEmailNode = document.getElementById('topEmail');
  const topAvatarNode = document.getElementById('topAvatar');

  if (topNameNode) topNameNode.textContent = userSessionData.name;
  if (topEmailNode) topEmailNode.textContent = userSessionData.email;
  if (topAvatarNode) topAvatarNode.textContent = userSessionData.avatarInitials;

  // --- 2. GATHER INTERACTIVE COMPONENTS SELECTORS ---
  const securityForm = document.getElementById('securityForm');
  const currentPasswordInput = document.getElementById('currentPassword');
  const newPasswordInput = document.getElementById('newPassword');
  const confirmNewPasswordInput = document.getElementById('confirmNewPassword');
  const metaLastUpdatedSpan = document.getElementById('metaLastUpdated');

  // Hydrate persistent updating historical timestamps records
  function loadSecurityMetadata() {
    const passwordLastModified = localStorage.getItem('passwordLastModified');
    if (passwordLastModified && metaLastUpdatedSpan) {
      metaLastUpdatedSpan.textContent = new Date(passwordLastModified).toLocaleDateString();
    }
  }
  loadSecurityMetadata();

  // --- 3. CRYPTO FORM SUBMISSION ROUTINES & INTEGRITY CHECKS ---
  if (securityForm) {
    securityForm.addEventListener('submit', function(e) {
      e.preventDefault(); // Stop standard browser thread reloads

      const curPass = currentPasswordInput.value.trim();
      const newPass = newPasswordInput.value.trim();
      const confPass = confirmNewPasswordInput.value.trim();

      // Check for empty fields boxes parameters
      if (!curPass || !newPass || !confPass) {
        alert("Security Violation: All fields are required! Please complete entry boxes before execution.");
        return;
      }

      // Check minimal data payload length parameters boundaries
      if (newPass.length < 6) {
        alert("Security Constraint Error: Password must be at least 6 characters long.");
        return;
      }

      // Check integrity comparison values alignment loops
      if (newPass !== confPass) {
        alert("Security Grid Mismatch: The values inside New Password and Confirm box selections do not match!");
        return;
      }

      // Commit dynamic date changes directly to storage arrays memory records
      const currentTimestampString = new Date().toISOString();
      localStorage.setItem('passwordLastModified', currentTimestampString);
      
      // Update inline UI elements log state text directly
      if (metaLastUpdatedSpan) metaLastUpdatedSpan.textContent = new Date(currentTimestampString).toLocaleDateString();
      
      // Append tracking row event data logs directly to the master notifications log stack array
      pushSystemActivityLog('Password Changed', 'Account credentials modified successfully.');
      
      securityForm.reset(); // Wipe entries cleanly out of fields boxes elements
      alert("Success: Credentials values updated securely within local browser variables.");
    });
  }

  // --- 4. DATA LOGGING ENGINE INTEGRITY COMPILING TOOL ---
  function pushSystemActivityLog(title, description) {
    const logsJson = localStorage.getItem('systemActivityLogsArray') || '[]';
    let logsList = [];
    try {
      logsList = JSON.parse(logsJson);
    } catch(e) { logsList = []; }

    const logPayload = {
      eventTitle: title,
      eventDescription: description,
      relativeTimeString: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    logsList.push(logPayload);
    if (logsList.length > 5) logsList.shift(); // Keep logs memory footprint stable
    localStorage.setItem('systemActivityLogsArray', JSON.stringify(logsList));
  }

  // --- 5. CORE THEME SCHEMAS PERSISTENCE CONTROL ---
  function syncThemeState() {
    const currentSavedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentSavedTheme);
  }
  syncThemeState();
});
