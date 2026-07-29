document.addEventListener("DOMContentLoaded", function() {
  
  // --- 1. LOCAL STORAGE ACCESS CONTROL & GUEST FALLBACK PROTOCOL ---
  const activeSessionToken = localStorage.getItem('activeSession');
  
  // Standard default fallbacks parameters if user did not pass login credentials
  let userSessionData = {
    email: 'demo@webtech.practice',
    name: 'Demo User',
    avatarInitials: 'DU'
  };

  if (activeSessionToken) {
    try {
      const parsedSession = JSON.parse(activeSessionToken);
      
      // Dynamic parse evaluation routines capturing parameters from custom form inputs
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
        userSessionData.email = parsedPayload.email.trim();
        userSessionData.name = parsedPayload.name || 'Demo User';
        userSessionData.avatarInitials = userSessionData.name.substring(0, 2).toUpperCase();
      }
    } catch (err) {
      console.log("Safe storage profile settings session configuration error logs.");
    }
  }

  // Identify tracking view text selectors nodes
  const topNameNode = document.getElementById('topName');
  const topEmailNode = document.getElementById('topEmail');
  const topAvatarNode = document.getElementById('topAvatar');
  const emailInputNode = document.getElementById('email');

  // Paint dynamic values directly into layout elements layers blocks
  if (topNameNode) topNameNode.textContent = userSessionData.name;
  if (topEmailNode) topEmailNode.textContent = userSessionData.email;
  if (topAvatarNode) topAvatarNode.textContent = userSessionData.avatarInitials;
  if (emailInputNode) emailInputNode.value = userSessionData.email;

  // --- 2. INPUT ELEMENTS GATHERING & METADATA SELECTION ---
  const profileForm = document.getElementById('profileForm');
  const fullNameInput = document.getElementById('fullName');
  const dobInput = document.getElementById('dob');
  const phoneInput = document.getElementById('phone');
  const streetInput = document.getElementById('streetAddress');
  const pinInput = document.getElementById('pinCode');
  const cityInput = document.getElementById('city');
  const countryInput = document.getElementById('country');
  const githubInput = document.getElementById('github');

  // Load existing profile changes values from local memory arrays
  function hydrateProfileFormFromMemory() {
    const cachedMetadataJson = localStorage.getItem('userProfileMetadata');
    if (cachedMetadataJson) {
      try {
        const profile = JSON.parse(cachedMetadataJson);
        if (profile.fullName) fullNameInput.value = profile.fullName;
        if (profile.dob) dobInput.value = profile.dob;
        if (profile.phone) phoneInput.value = profile.phone;
        if (profile.street) streetInput.value = profile.street;
        if (profile.pin) pinInput.value = profile.pin;
        if (profile.city) cityInput.value = profile.city;
        if (profile.country) countryInput.value = profile.country;
        if (profile.github) githubInput.value = profile.github;
      } catch (e) {
        console.log("Hydration tracking loop context mismatch.");
      }
    }
  }
  hydrateProfileFormFromMemory();

  // --- 3. SAVE PROFILE DATA PIPELINE SUBMISSION ---
  profileForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Halt native page reloads execution

    // Basic required validation loop check constraints
    if (!fullNameInput.value.trim() || !phoneInput.value.trim() || !cityInput.value.trim() || !countryInput.value.trim()) {
      alert("Submission Rejected: Please fill out compulsory information grids inside Personal Info and Location sections.");
      return;
    }

    const userProfilePayload = {
      fullName: fullNameInput.value.trim(),
      dob: dobInput.value,
      phone: phoneInput.value.trim(),
      street: streetInput.value.trim(),
      pin: pinInput.value.trim(),
      city: cityInput.value.trim(),
      country: countryInput.value.trim(),
      github: githubInput.value.trim(),
      updatedAt: new Date().toISOString()
    };

    // Store JSON string inside persistent local memory keys parameters arrays
    localStorage.setItem('userProfileMetadata', JSON.stringify(userProfilePayload));
    
    // Dynamically update session name changes if full name was modified
    userSessionData.name = fullNameInput.value.trim();
    userSessionData.avatarInitials = userSessionData.name.substring(0, 2).toUpperCase();
    if (topNameNode) topNameNode.textContent = userSessionData.name;
    if (topAvatarNode) topAvatarNode.textContent = userSessionData.avatarInitials;

    alert("Success: Profile preferences committed cleanly to localStorage parameters.");
  });

  // --- 4. DISCARD PROGRESS CHANGES DISMISSER PROTOCOL ---
  const cancelChangesBtn = document.getElementById('cancelChangesBtn');
  if (cancelChangesBtn) {
    cancelChangesBtn.addEventListener('click', function() {
      if (confirm("Are you sure you want to discard your unsaved progress changes?")) {
        profileForm.reset();
        if (emailInputNode) emailInputNode.value = userSessionData.email;
        hydrateProfileFormFromMemory(); // Re-apply original parameters values from memory records
      }
    });
  }

  // --- 5. LOGOUT CONTROL PIPELINE INTERCEPTOR ---
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
      if (confirm("Are you sure you want to log out of your session?")) {
        localStorage.removeItem('activeSession');
        window.location.href = 'login.html';
      }
    });
  }

  // --- 6. CORE THEME SCHEMAS PERSISTENCE CONTROL ---
  function syncThemeState() {
    const currentSavedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentSavedTheme);
  }
  syncThemeState();
});
