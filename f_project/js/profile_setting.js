document.addEventListener("DOMContentLoaded", function() {
  
//LOCAL STORAGE ACCESS CONTROL & ROUTING GUARDS
  const activeSessionToken = localStorage.getItem('activeSession');
  const usersJson = localStorage.getItem('allRegisteredUsers') || '[]';

  if (!activeSessionToken || usersJson === '[]') {
    alert("Please sign in your user dashboard");
    window.location.href = 'login.html';
    return;
  }

  const parsedSession = JSON.parse(activeSessionToken);
  const usersList = JSON.parse(usersJson);

  const currentUser = usersList.find(user => user.email === parsedSession.email);

  if (!currentUser) {
    alert("User mismatch. Please log in again.");
    window.location.href = 'login.html';
    return;
  }

  //GENERATE AND UPDATE SIDEBAR & WELCOME METADATA
  const fullName = `${currentUser.firstName} ${currentUser.lastName}`;
  const firstInitial = currentUser.firstName.charAt(0).toUpperCase();
  const lastInitial = currentUser.lastName.charAt(0).toUpperCase();
  const avatarInitials = firstInitial + lastInitial;

  const topNameNode = document.getElementById('topName');
  const topEmailNode = document.getElementById('topEmail');
  const topAvatarNode = document.getElementById('topAvatar');

  if (topNameNode) topNameNode.textContent = fullName;
  if (topEmailNode) topEmailNode.textContent = currentUser.email;
  if (topAvatarNode) topAvatarNode.textContent = avatarInitials;

  const profileForm = document.getElementById('profileForm');
  const fullNameInput = document.getElementById('fullName');
  const emailInputNode = document.getElementById('email');
  
  const dobInput = document.getElementById('dob');
  const phoneInput = document.getElementById('phone');
  const streetInput = document.getElementById('streetAddress');
  const pinInput = document.getElementById('pinCode');
  const cityInput = document.getElementById('city');
  const countryInput = document.getElementById('country');
  const githubInput = document.getElementById('github');

  if (fullNameInput) fullNameInput.value = fullName;
  if (emailInputNode) emailInputNode.value = currentUser.email;

  function hydrateProfileFormFromMemory() {
    const cachedMetadataJson = localStorage.getItem(`userProfileMetadata_${currentUser.email}`);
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
        console.log("Profile details extraction loop exception log.");
      }
    }
  }
  hydrateProfileFormFromMemory();

  // SAVE PROFILE CHANGES BACK TO MULTIPLE USERS ARRAY
  if (profileForm) {
    profileForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const submittedName = fullNameInput.value.trim();

      if (!submittedName || !phoneInput.value.trim() || !cityInput.value.trim() || !countryInput.value.trim()) {
        alert("Submission Rejected: Please fill out.");
        return;
      }

      const userProfilePayload = {
        fullName: submittedName,
        dob: dobInput.value,
        phone: phoneInput.value.trim(),
        street: streetInput.value.trim(),
        pin: pinInput.value.trim(),
        city: cityInput.value.trim(),
        country: countryInput.value.trim(),
        github: githubInput.value.trim(),
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem(`userProfileMetadata_${currentUser.email}`, JSON.stringify(userProfilePayload));
      
    
      const nameParts = submittedName.split(" ");
      currentUser.firstName = nameParts[0] || submittedName;
      currentUser.lastName = nameParts.slice(1).join(" ") || "";
      localStorage.setItem('allRegisteredUsers', JSON.stringify(usersList));

    
      const newFirstInitial = currentUser.firstName.charAt(0).toUpperCase();
      const newLastInitial = currentUser.lastName.charAt(0).toUpperCase();
      
      if (topNameNode) topNameNode.textContent = submittedName;
      if (topAvatarNode) topAvatarNode.textContent = newFirstInitial + newLastInitial;

      alert("successfully your account registry.");
    });
  }

  //DISCARD PROGRESS CHANGES DISMISSER
  const cancelChangesBtn = document.getElementById('cancelChangesBtn');
  if (cancelChangesBtn) {
    cancelChangesBtn.addEventListener('click', function() {
      if (confirm("you want to discard your unsaved progress")) {
        profileForm.reset();
        if (fullNameInput) fullNameInput.value = fullName;
        if (emailInputNode) emailInputNode.value = currentUser.email;
        hydrateProfileFormFromMemory(); 
      }
    });
  }

  //LOGOUT CONTROL PIPELINE INTERCEPTOR
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
      if (confirm("Are you sure you want to log out")) {
        localStorage.removeItem('activeSession');
        window.location.href = 'login.html';
      }
    });
  }

  //SYNC GLOBAL DESIGN THEME MODE
  function syncThemeState() {
    const currentSavedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', currentSavedTheme);
  }
  syncThemeState();
});
