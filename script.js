const DAILY_XP_LIMIT = 250;

// MOBILE DETECTION AND OPTIMIZATIONS
function isMobileDevice() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
         window.innerWidth <= 768;
}

function optimizeForMobile() {
  if (isMobileDevice()) {
    // Add mobile-specific optimizations
    document.body.classList.add('mobile-device');
    
    // Prevent pull-to-refresh on mobile browsers
    document.addEventListener('touchmove', function(e) {
      if (e.touches.length > 1) {
        e.preventDefault(); // Prevent pinch zoom
      }
    }, { passive: false });
    
    // Handle orientation changes
    window.addEventListener('orientationchange', function() {
      setTimeout(function() {
        // Re-layout after orientation change
        updateUI();
      }, 500);
    });
    
    // Improve touch feedback
    const touchElements = document.querySelectorAll('button, .tab-btn, .theme-option, .profile-option, .color-theme-option');
    touchElements.forEach(element => {
      element.addEventListener('touchstart', function() {
        this.style.transform = 'scale(0.98)';
      });
      element.addEventListener('touchend', function() {
        this.style.transform = '';
      });
    });
    
    // Auto-hide tab navigation on scroll
    let lastScrollY = window.scrollY;
    const tabNav = document.querySelector('.tab-navigation');
    
    window.addEventListener('scroll', function() {
      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollY;
      
      if (Math.abs(scrollDelta) > 10) { // Threshold to prevent jitter
        if (scrollDelta > 0) {
          // Scrolling down - hide tab navigation
          tabNav.classList.add('hidden');
        } else {
          // Scrolling up - show tab navigation
          tabNav.classList.remove('hidden');
        }
      }
      
      lastScrollY = currentScrollY;
    });
    
    console.log('Mobile optimizations enabled');
  }
}

// TAB SWITCHING FUNCTION
function switchTab(tabName, event) {
  // Hide all tab contents
  const tabContents = document.querySelectorAll('.tab-content');
  tabContents.forEach(tab => tab.classList.remove('active'));
  
  // Remove active class from all buttons
  const tabButtons = document.querySelectorAll('.tab-btn');
  tabButtons.forEach(btn => btn.classList.remove('active'));
  
  // Show selected tab
  const selectedTab = document.getElementById(tabName + '-tab');
  if (selectedTab) {
    selectedTab.classList.add('active');
  }
  
  // Highlight active button
  if (event && event.target) {
    event.target.classList.add('active');
  } else {
    // Fallback: find the button by tab name
    const activeButton = document.querySelector(`button[onclick*="${tabName}"]`);
    if (activeButton) {
      activeButton.classList.add('active');
    }
  }
  
  // Save preference
  localStorage.setItem('activeTab', tabName);
}

// Load saved tab preference on page load
function loadTabPreference() {
  const savedTab = localStorage.getItem('activeTab') || 'dashboard';
  switchTab(savedTab);
}

// BACKGROUND THEME FUNCTIONS
function setBackground(themeName, event) {
  let backgroundUrl;
  
  // Handle different background types
  if (themeName === 'anime-male') {
    backgroundUrl = 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1920&h=1080&fit=crop&crop=center';
  } else if (themeName === 'anime-female') {
    backgroundUrl = 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=1920&h=1080&fit=crop&crop=center';
  } else if (themeName.startsWith('data:') || themeName.startsWith('http')) {
    // Custom uploaded background or URL
    backgroundUrl = themeName;
  } else {
    // Local file
    backgroundUrl = `${themeName}.png`;
  }
  
  document.body.style.backgroundImage = `linear-gradient(135deg, rgba(0, 0, 0, 0.8), rgba(0, 17, 34, 0.8), rgba(0, 0, 0, 0.8)), url('${backgroundUrl}')`;
  localStorage.setItem('backgroundTheme', themeName);
  
  // Update theme option borders
  const themeOptions = document.querySelectorAll('.theme-option');
  themeOptions.forEach(option => option.style.borderColor = 'transparent');
  if (event && event.currentTarget) {
    event.currentTarget.style.borderColor = '#00aaff';
  }
  
  // Show success message
  showNotification('Background theme updated!');
}

function setColorTheme(themeName, event) {
  // Set data-theme attribute
  document.body.setAttribute('data-theme', themeName);
  
  // Save preference
  localStorage.setItem('colorTheme', themeName);
  
  // Update color theme option selection
  const colorThemeOptions = document.querySelectorAll('.color-theme-option');
  colorThemeOptions.forEach(option => {
    option.classList.toggle('active', option.getAttribute('data-theme') === themeName);
  });

  if (event && event.currentTarget) {
    event.currentTarget.classList.add('active');
  }
  
  // Show success message
  showNotification(`Color theme changed to ${themeName}!`);
}

function setFont(fontName, event) {
  // Set data-font attribute
  document.body.setAttribute('data-font', fontName);
  
  // Save preference
  localStorage.setItem('fontFamily', fontName);
  
  // Update font option selection
  const fontOptions = document.querySelectorAll('.font-option');
  fontOptions.forEach(option => {
    option.classList.toggle('active', option.getAttribute('data-font') === fontName);
  });

  if (event && event.currentTarget) {
    event.currentTarget.classList.add('active');
  }
  
  // Show success message
  showNotification(`Font changed to ${fontName}!`);
}

function uploadBackground(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const backgroundUrl = e.target.result;
      document.body.style.backgroundImage = `linear-gradient(135deg, rgba(0, 0, 0, 0.8), rgba(0, 17, 34, 0.8), rgba(0, 0, 0, 0.8)), url('${backgroundUrl}')`;
      localStorage.setItem('backgroundTheme', backgroundUrl);
      
      // Clear theme option borders
      const themeOptions = document.querySelectorAll('.theme-option');
      themeOptions.forEach(option => option.style.borderColor = 'transparent');
      
      showNotification('Custom background uploaded!');
    };
    reader.readAsDataURL(file);
  }
}

function resetBackground() {
  const defaultTheme = 'backsolo';
  document.body.style.backgroundImage = `linear-gradient(135deg, rgba(0, 0, 0, 0.8), rgba(0, 17, 34, 0.8), rgba(0, 0, 0, 0.8)), url('${defaultTheme}.png')`;
  localStorage.setItem('backgroundTheme', defaultTheme);
  
  // Clear theme option borders
  const themeOptions = document.querySelectorAll('.theme-option');
  themeOptions.forEach(option => option.style.borderColor = 'transparent');
  
  // Clear file input
  document.getElementById('backgroundUpload').value = '';
  
  showNotification('Background reset to default!');
}

// PROFILE PICTURE FUNCTIONS
function setProfilePicture(imageSrc, element) {
  const profileImg = document.getElementById('profileImg');
  const profilePicLarge = document.getElementById('profilePicLarge');
  const globalProfileImg = document.getElementById('globalProfileImg');
  profileImg.src = imageSrc;
  profilePicLarge.src = imageSrc;
  globalProfileImg.src = imageSrc;
  localStorage.setItem('profilePicture', imageSrc);
  
  // Update profile option borders
  const profileOptions = document.querySelectorAll('.profile-option');
  profileOptions.forEach(option => option.style.borderColor = 'transparent');
  if (element) {
    element.style.borderColor = '#00aaff';
  }
  
  showNotification('Profile picture updated!');
}



function uploadProfilePicture(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const profileImg = document.getElementById('profileImg');
      const profilePicLarge = document.getElementById('profilePicLarge');
      const globalProfileImg = document.getElementById('globalProfileImg');
      profileImg.src = e.target.result;
      profilePicLarge.src = e.target.result;
      globalProfileImg.src = e.target.result;
      localStorage.setItem('profilePicture', e.target.result);
      
      // Clear profile option borders
      const profileOptions = document.querySelectorAll('.profile-option');
      profileOptions.forEach(option => option.style.borderColor = 'transparent');
      
      showNotification('Custom profile picture uploaded!');
    };
    reader.readAsDataURL(file);
  }
}

function resetProfilePicture() {
  const profileImg = document.getElementById('profileImg');
  const profilePicLarge = document.getElementById('profilePicLarge');
  const globalProfileImg = document.getElementById('globalProfileImg');
  profileImg.src = '1.jpg';
  profilePicLarge.src = '1.jpg';
  globalProfileImg.src = '1.jpg';
  localStorage.removeItem('profilePicture');
  
  // Clear profile option borders
  const profileOptions = document.querySelectorAll('.profile-option');
  profileOptions.forEach(option => option.style.borderColor = 'transparent');
  
  // Clear file input
  document.getElementById('profileUpload').value = '';
  
  showNotification('Profile picture reset to default!');
}

// NOTIFICATION SYSTEM
function showNotification(message) {
  // Remove existing notification
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }
  
  // Create new notification
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  document.body.appendChild(notification);
  
  // Auto remove after 3 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.remove();
    }
  }, 3000);
}

// LOAD USER PREFERENCES ON PAGE LOAD
function loadUserPreferences() {
  // Load background theme
  const savedTheme = localStorage.getItem('backgroundTheme') || 'backsolo';
  setBackground(savedTheme);
  
  // Load color theme
  const savedColorTheme = localStorage.getItem('colorTheme') || 'blue';
  document.body.setAttribute('data-theme', savedColorTheme);
  
  // Load font
  const savedFont = localStorage.getItem('fontFamily') || 'orbitron';
  document.body.setAttribute('data-font', savedFont);
  
  // Load profile picture
  const savedProfilePic = localStorage.getItem('profilePicture') || '1.jpg';
  document.getElementById('profileImg').src = savedProfilePic;
  document.getElementById('globalProfileImg').src = savedProfilePic;
  document.getElementById('profilePicLarge').src = savedProfilePic;

  // Highlight current selections
  setTimeout(() => {
    // Highlight current background
    const themeOptions = document.querySelectorAll('.theme-option');
    themeOptions.forEach(option => {
      const imgElement = option.querySelector('img');
      const onclickAttr = option.getAttribute('onclick');
      
      if (onclickAttr) {
        const themeName = onclickAttr.match(/setBackground\('([^']+)'\)/)?.[1];
        if (themeName === savedTheme) {
          option.style.borderColor = '#00aaff';
        }
      }
    });
    
    // Highlight current color theme
    const colorThemeOptions = document.querySelectorAll('.color-theme-option');
    colorThemeOptions.forEach(option => {
      const themeName = option.getAttribute('data-theme');
      if (themeName === savedColorTheme) {
        option.classList.add('active');
      }
    });
    
    // Highlight current font
    const fontOptions = document.querySelectorAll('.font-option');
    fontOptions.forEach(option => {
      const fontName = option.getAttribute('data-font');
      if (fontName === savedFont) {
        option.classList.add('active');
      }
    });
    
    // Highlight current profile picture
    const profileOptions = document.querySelectorAll('.profile-option');
    profileOptions.forEach(option => {
      if (option.src.includes(savedProfilePic)) {
        option.style.borderColor = '#00aaff';
      }
    });
  }, 100);
}

function checkFirstTimeUser() {
  const onboardComplete = localStorage.getItem('lifeRPGOnboardComplete');
  if (!onboardComplete) {
    const modal = document.getElementById('onboardingModal');
    if (modal) {
      modal.classList.add('active');
    }
    document.body.classList.add('no-scroll');
    return;
  }

  // Enforce default state gender
  if (!state.gender) {
    state.gender = 'unspecified';
    save();
  }
}

function pickOnboardBackground(themeName) {
  // Set a preview theme in localStorage and immediate background
  setBackground(themeName);
  localStorage.setItem('onboardBackground', themeName);
}

function completeOnboarding() {
  const name = (document.getElementById('onboardName') || {}).value || state.name || 'Ryoshi';
  const genderInput = document.querySelector('input[name="onboardGender"]:checked');
  const gender = genderInput ? genderInput.value : 'unspecified';
  const pickedBackground = localStorage.getItem('onboardBackground') || localStorage.getItem('backgroundTheme') || 'backsolo';
  const chosenColor = localStorage.getItem('colorTheme') || 'blue';

  // Apply preferences
  state.name = name.trim() || 'Ryoshi';
  state.gender = gender;
  localStorage.setItem('lifeRPGOnboardComplete', 'true');
  localStorage.setItem('backgroundTheme', pickedBackground);
  localStorage.setItem('colorTheme', chosenColor);

  setBackground(pickedBackground);
  setColorTheme(chosenColor);

  // Friendly defaults for first-time users
  if (!state.charClass || state.charClass === 'productivity') {
    state.charClass = 'personalized';
  }

  save();
  updateUI();
  generateAI();
  generateDailyTasks(true);

  const modal = document.getElementById('onboardingModal');
  if (modal) {
    modal.classList.remove('active');
  }
  document.body.classList.remove('no-scroll');

  showNotification('Welcome aboard! Onboarding complete.');
}


const FOOD_SCORES = {
  'apple': 8,
  'banana': 7,
  'orange': 6,
  'grapes': 5,
  'strawberries': 6,
  'blueberries': 7,
  'spinach': 9,
  'broccoli': 8,
  'carrots': 6,
  'salad': 7,
  'chicken': 5,
  'fish': 6,
  'eggs': 5,
  'yogurt': 6,
  'oats': 7,
  'rice': 4,
  'quinoa': 8,
  'bread': 3,
  'pasta': 3,
  'pizza': -5,
  'burger': -8,
  'fries': -6,
  'soda': -4,
  'candy': -7,
  'cake': -6,
  'ice cream': -5,
  'chips': -6,
  'alcohol': -10,
  'coffee': 2,
  'tea': 3,
  'water': 1
};

function evaluateFoodAI(food) {
  // Simple AI-like evaluation based on keywords
  const healthyKeywords = ['fruit', 'vegetable', 'lean', 'grilled', 'baked', 'salad', 'green', 'organic', 'whole grain', 'protein', 'vitamin'];
  const unhealthyKeywords = ['fried', 'sugar', 'fat', 'processed', 'junk', 'fast', 'soda', 'candy', 'cake', 'alcohol', 'chips'];

  const lowerFood = food.toLowerCase();
  let score = 0;

  for (const keyword of healthyKeywords) {
    if (lowerFood.includes(keyword)) score += 2;
  }

  for (const keyword of unhealthyKeywords) {
    if (lowerFood.includes(keyword)) score -= 2;
  }

  // Normalize score
  if (score > 5) score = 8;
  else if (score > 0) score = 5;
  else if (score < -5) score = -8;
  else if (score < 0) score = -5;
  else score = 3; // Neutral

  return score;
}

const TASK_TEMPLATES = {
  productivity: [
    { type: 'study', label: 'Read a chapter of textbook', baseXP: 8, baseReps: 1 },
    { type: 'study', label: 'Watch tutorial video', baseXP: 7, baseReps: 1 },
    { type: 'productive', label: 'Complete focused work session', baseXP: 9, baseReps: 1 },
    { type: 'productive', label: 'Plan next day goals', baseXP: 5, baseReps: 1 }
  ],
  physical: [
    { type: 'workout', label: 'Do 20 pushups', baseXP: 8, baseReps: 20 },
    { type: 'workout', label: 'Jog for 20 minutes', baseXP: 9, baseReps: 20 },
    { type: 'workout', label: 'Do squats (30 reps)', baseXP: 10, baseReps: 30 },
    { type: 'workout', label: 'Stretch for 15 minutes', baseXP: 6, baseReps: 15 }
  ],
  all: [
    { type: 'study', label: 'Read a chapter', baseXP: 7, baseReps: 1 },
    { type: 'workout', label: 'Walk 30 minutes', baseXP: 7, baseReps: 30 },
    { type: 'productive', label: 'Organize workspace', baseXP: 6, baseReps: 1 },
    { type: 'practice', label: 'Learn new skill for 20 minutes', baseXP: 8, baseReps: 20 }
  ],
  purification: [
    { type: 'habit', label: 'Avoid social media for 2 hours', baseXP: 10, baseReps: 2 },
    { type: 'habit', label: 'Finish day without snacks', baseXP: 12, baseReps: 1 },
    { type: 'habit', label: 'Meditate 10 minutes', baseXP: 6, baseReps: 10 },
    { type: 'habit', label: 'Practice gratitude log', baseXP: 5, baseReps: 1 }
  ]
};

function defaultState(name = 'Ryoshi', charClass = 'productivity') {
  return {
    name,
    charClass,
    xp: 0,
    level: 1,
    streak: 0,
    lastDate: new Date().toDateString(),
    lastActive: Date.now(),
    dailyXP: 0,
    dailyDate: new Date().toDateString(),
    dailyTasksDate: new Date().toDateString(),
    tasks: [],
    status: [],
    stats: {
      strength: 0,
      intelligence: 0,
      endurance: 0,
      willpower: 0
    },
    inventory: [],
    questLog: {}, // Now organized by date
    sleepStartTime: null,
    sleepEndTime: null,
    questLogViewDate: new Date().toDateString(), // Track which day we're viewing
    previewTasks: null, // For task personalization preview
    personalizedTasks: null, // For storing user's personalized task template
    gender: 'unspecified' // Gender for personalization tuning
  };
}

let state;
try {
  const stored = localStorage.getItem('lifeRPG');
  state = stored ? JSON.parse(stored) : null;
  if (!state || typeof state !== 'object' || Array.isArray(state)) throw new Error('Invalid stored state');

  if (!('name' in state) || !state.name) {
    state.name = 'Ryoshi';
  }
  if (!('charClass' in state) || !state.charClass) {
    state.charClass = 'productivity';
  }
  if (!('dailyXP' in state)) {
    state.dailyXP = 0;
  }
  if (!('dailyDate' in state)) {
    state.dailyDate = new Date().toDateString();
  }
  if (!('dailyTasksDate' in state)) {
    state.dailyTasksDate = new Date().toDateString();
  }
  if (!('tasks' in state)) {
    state.tasks = [];
  }
  // Migrate old questLog (array) to new format (object by date)
  if (!('questLog' in state)) {
    state.questLog = {};
  } else if (Array.isArray(state.questLog)) {
    // Convert old array format to new date-based format
    const oldLog = state.questLog;
    const today = new Date().toDateString();
    state.questLog = {};
    if (oldLog.length > 0) {
      state.questLog[today] = oldLog;
    }
  }
  if (!('questLogViewDate' in state)) {
    state.questLogViewDate = new Date().toDateString();
  }
  if (!('sleepStartTime' in state)) {
    state.sleepStartTime = null;
  }
  if (!('sleepEndTime' in state)) {
    state.sleepEndTime = null;
  }
  if (!('previewTasks' in state)) {
    state.previewTasks = null;
  }
  if (!('personalizedTasks' in state)) {
    state.personalizedTasks = null;
  }
} catch (err) {
  console.warn('Could not parse lifeRPG state from localStorage, resetting to default.', err);
  state = defaultState();
}

let previousLevel = state.level;
let previousXP = state.xp;

function save() {
  localStorage.setItem('lifeRPG', JSON.stringify(state));
}

// Helper function to log quest entries organized by date
function logQuestEntry(message) {
  const today = new Date().toDateString();
  if (!state.questLog[today]) {
    state.questLog[today] = [];
  }
  state.questLog[today].push(message);
}

// Get quest log for a specific date (default: today)
function getQuestLogForDate(date = new Date().toDateString()) {
  return state.questLog[date] || [];
}

// Get all dates that have quest logs
function getAllQuestLogDates() {
  return Object.keys(state.questLog).sort().reverse(); // Most recent first
}

// Navigate to previous day's quest log
function previousQuestDay() {
  const currentDate = new Date(state.questLogViewDate);
  currentDate.setDate(currentDate.getDate() - 1);
  state.questLogViewDate = currentDate.toDateString();
  save();
  updateUI();
}

// Navigate to next day's quest log
function nextQuestDay() {
  const currentDate = new Date(state.questLogViewDate);
  const today = new Date();
  if (currentDate.toDateString() !== today.toDateString()) {
    currentDate.setDate(currentDate.getDate() + 1);
    state.questLogViewDate = currentDate.toDateString();
    save();
    updateUI();
  }
}

// Jump to today's quest log
function todayQuestLog() {
  state.questLogViewDate = new Date().toDateString();
  save();
  updateUI();
}

function clearTodayQuestLog() {
  const today = new Date().toDateString();
  if (state.questLog[today]) {
    delete state.questLog[today];
    if (state.questLogViewDate === today) {
      state.questLogViewDate = today;
    }
    save();
    updateUI();
    showNotification('Today\'s quest log cleared.');
  } else {
    showNotification('No quest log entries found for today.');
  }
}

function clearQuestLog() {
  if (confirm('Are you sure you want to clear the entire quest log? This action cannot be undone.')) {
    state.questLog = {};
    state.questLogViewDate = new Date().toDateString();
    save();
    updateUI();
    showNotification('All quest log entries cleared.');
  }
}

function xpForLevel(level) {
  return (level - 1) * 120; // 120 xp per level target gives ~11,880 xp for level 100
}

function getLevel(xp) {
  const level = Math.floor(xp / 120) + 1;
  return Math.min(100, Math.max(1, level));
}

function getRank(level) {
  if (level >= 91) return 'SSS Rank';
  if (level >= 71) return 'SS Rank';
  if (level >= 51) return 'S Rank';
  if (level >= 41) return 'A Rank';
  if (level >= 31) return 'B Rank';
  if (level >= 21) return 'C Rank';
  if (level >= 11) return 'D Rank';
  return 'E Rank';
}

function getRankTitle(level) {
  if (level >= 100) return 'Monarch Level';
  if (level >= 91) return 'Beyond SSS Rank';
  return 'Aspirant';
}

function setPlayerName() {
  const nameInput = document.getElementById('playerNameInput');
  if (!nameInput) return;

  const newName = String(nameInput.value || '').trim();
  if (newName.length === 0) {
    showNotification('Name cannot be empty');
    return;
  }

  state.name = newName;
  save();
  updateUI();
  showNotification(`Player name updated to ${newName}`);
}

function resetDailyXPIfNeeded() {
  const today = new Date().toDateString();
  if (state.dailyDate !== today) {
    state.dailyDate = today;
    state.dailyXP = 0;
  }
}

function resetDailyTasksIfNeeded() {
  const now = new Date();
  const today = now.toDateString();
  const lastDay = state.dailyTasksDate ? new Date(state.dailyTasksDate) : new Date(today);

  // Days elapsed since last check (can be >1 when closed overnight)
  const elapsedDays = Math.floor((now - lastDay) / (1000 * 60 * 60 * 24));
  if (elapsedDays <= 0) return;

  // First missed day: calculate based on existing task completion
  const incompleteTasks = (state.tasks || []).filter(task => !task.done);
  if (incompleteTasks.length > 0) {
    const currentXP = state.xp;
    const penaltyXP = Math.floor(currentXP * 0.25);
    state.xp -= penaltyXP;
    state.xp = Math.max(0, state.xp);
    logQuestEntry(`Midnight penalty: ${incompleteTasks.length} incomplete tasks, -${penaltyXP} XP`);
    showPenaltyAnimation();
  } else {
    logQuestEntry('Midnight check: no incomplete tasks, no penalty.');
  }

  // Extra missed days while app was closed
  for (let day = 2; day <= elapsedDays; day++) {
    const extraPenaltyXP = Math.floor(state.xp * 0.25);
    state.xp -= extraPenaltyXP;
    state.xp = Math.max(0, state.xp);
    logQuestEntry(`Missed day ${day}: auto penalty -${extraPenaltyXP} XP`);
    showPenaltyAnimation();
  }

  // Force today task refresh (cannot refresh manually)
  state.dailyTasksDate = today;
  state.tasks = [];
  generateDailyTasks();
}

function classXPBonus(xp, taskType) {
  if (state.charClass === 'productivity' && (taskType === 'study' || taskType === 'productive')) {
    return Math.round(xp * 1.25);
  }
  if (state.charClass === 'physical' && taskType === 'workout') {
    return Math.round(xp * 1.25);
  }
  if (state.charClass === 'purification') {
    if (state.streak >= 7) return Math.round(xp * 1.2);
    if (taskType === 'habit') return Math.round(xp * 1.15);
  }
  if (state.charClass === 'personalized') {
    // Personalized tasks get a small bonus for being custom-tailored
    return Math.round(xp * 1.1);
  }
  return xp;
}

function generateDailyTasks() {
  const today = new Date().toDateString();
  state.dailyTasksDate = today;

  let baseTasks;
  
  // Check if user has personalized tasks
  if (state.charClass === 'personalized' && state.personalizedTasks) {
    baseTasks = state.personalizedTasks;
  } else {
    baseTasks = TASK_TEMPLATES[state.charClass] || TASK_TEMPLATES.all;
  }
  
  const levelGrowth = Math.max(0, state.level - 5); // Harder after level 5
  const levelFactor = 1 + (levelGrowth * 0.06); // 6% difficulty increase per level after 5

  // Gender-influenced boost (more personalization)
  let genderBoost = 1;
  if (state.gender === 'male') genderBoost = 1.05;
  else if (state.gender === 'female') genderBoost = 1.03;
  else if (state.gender === 'nonbinary') genderBoost = 1.04;

  state.tasks = baseTasks.map((task, idx) => {
    const baseReps = task.baseReps || task.reps; // Handle both template and personalized tasks
    const difficulty = Math.min(100, Math.floor(baseReps * levelFactor));
    const baseXP = task.baseXP || task.baseXP; // Ensure baseXP exists
    const xpBoost = (1 + (levelGrowth * 0.05)) * genderBoost; // 5% XP boost per level after 5, plus gender tweak
    return {
      id: `${today}-${idx}`,
      type: task.type,
      label: task.label,
      reps: difficulty,
      baseXP: Math.max(1, Math.round(baseXP * xpBoost)),
      done: false
    };
  });

  updateTaskUI();
  save();
}

function updateTaskUI() {
  const container = document.getElementById('taskList');
  if (!container) return;

  if (!state.tasks.length) {
    container.innerHTML = 'No tasks yet.';
    return;
  }

  container.innerHTML = state.tasks.map(task => {
    const className = task.done ? 'task-done' : 'task-item';
    const completeBtn = task.done ? 'Completed' : `<button onclick="completeTask('${task.id}')">Complete</button>`;
    return `<div class="${className}"><strong>${task.label}</strong> (${task.reps} units) - XP: ${task.baseXP} ${completeBtn}</div>`;
  }).join('');
}

function completeTask(id) {
  const task = state.tasks.find(t => t.id === id);
  if (!task || task.done) return;

  task.done = true;
  let rewardXP = classXPBonus(task.baseXP + Math.round(task.baseXP * (state.level * 0.02)), task.type);
  let xpAwarded = addXP(rewardXP);

  logQuestEntry(`Task complete (${task.label}) - +${xpAwarded} XP`);
  state.stats.endurance += (task.type === 'workout' ? 1 : 0);
  state.stats.intelligence += (task.type === 'study' ? 1 : 0);
  state.stats.willpower += (task.type === 'productive' || task.type === 'habit' ? 1 : 0);

  save(); updateUI(); checkWarnings(); generateAI(); updateTaskUI();
}

function addXP(amount) {
  resetDailyXPIfNeeded();

  if (amount <= 0) {
    state.xp += amount;
    return amount;
  }

  const allowed = Math.max(0, DAILY_XP_LIMIT - state.dailyXP);
  const granted = Math.min(amount, allowed);

  state.xp += granted;
  state.dailyXP += granted;

  if (amount > granted) {
    logQuestEntry(`Daily limit reached: +${granted} XP (blocked ${amount - granted} XP)`);
  }

  return granted;
}

function animateLevelUp() {
  const levelDisplay = document.getElementById('level');
  levelDisplay.classList.add('level-up');
  showLevelUpOverlay(`LEVEL ${state.level + 1} UNLOCKED`);

  setTimeout(() => {
    levelDisplay.classList.remove('level-up');
    hideLevelUpOverlay();
  }, 1000);
}

function showLevelUpOverlay(text) {
  const overlay = document.getElementById('levelUpOverlay');
  const details = document.getElementById('levelUpDetails');
  details.innerText = text;
  overlay.classList.add('active');
}

function hideLevelUpOverlay() {
  const overlay = document.getElementById('levelUpOverlay');
  overlay.classList.remove('active');
}

function showPenaltyAnimation() {
  // Flash red on body
  document.body.classList.add('penalty-flash');
  // Show penalty overlay with message
  const penaltyOverlay = document.getElementById('penaltyOverlay');
  penaltyOverlay.classList.add('active');
  // After 2 seconds, hide overlay and show red dots on XP bar
  setTimeout(() => {
    penaltyOverlay.classList.remove('active');
    const xpBar = document.getElementById('xpFill');
    xpBar.classList.add('penalty-dots');
    // After another 2 seconds, remove dots and flash
    setTimeout(() => {
      xpBar.classList.remove('penalty-dots');
      document.body.classList.remove('penalty-flash');
    }, 2000);
  }, 2000);
}

function animateXPBar() {
  const xpBar = document.getElementById('xpFill');
  xpBar.classList.add('xp-burst');
  setTimeout(() => xpBar.classList.remove('xp-burst'), 900);
}

function updateUI() {
  resetDailyXPIfNeeded();
  resetDailyTasksIfNeeded();

  const currentLevel = getLevel(state.xp);

  if (currentLevel > previousLevel) {
    animateLevelUp();
  }

  if (state.xp > previousXP) {
    animateXPBar();
  }

  state.level = currentLevel;
  previousLevel = currentLevel;
  previousXP = state.xp;

  document.getElementById('name').innerText = state.name || 'Ryoshi';
  document.getElementById('level').innerText = state.level;
  document.getElementById('rank').innerText = getRank(state.level);
  document.getElementById('rankTitle').innerText = `Title: ${getRankTitle(state.level)}`;
  document.getElementById('genderDisplay').innerText = state.gender || 'unspecified';
  document.getElementById('xp').innerText = state.xp;
  document.getElementById('streak').innerText = state.streak;

  // Update global profile header
  document.getElementById('globalName').innerText = state.name || 'Ryoshi';
  document.getElementById('globalLevel').innerText = state.level;
  document.getElementById('globalRank').innerText = getRank(state.level);
  document.getElementById('globalRankTitle').innerText = `Title: ${getRankTitle(state.level)}`;

  // Update profile tab elements
  document.getElementById('profileName').innerText = state.name || 'Ryoshi';
  document.getElementById('profileLevel').innerText = state.level;
  document.getElementById('profileTitle').innerText = getRankTitle(state.level);
  document.getElementById('profileRank').innerText = getRank(state.level);

  const levelStartXP = xpForLevel(state.level);
  const levelNextXP = xpForLevel(Math.min(100, state.level + 1));
  const levelDelta = Math.max(1, levelNextXP - levelStartXP);
  const currentXPInLevel = Math.max(0, state.xp - levelStartXP);

  if (state.level >= 100) {
    document.getElementById('experience').innerText = 'MAX';
  } else {
    document.getElementById('experience').innerText = `${currentXPInLevel}/${levelDelta}`;
  }

  // Update profile picture on profile tab
  const savedProfilePic = localStorage.getItem('profilePicture') || 'profile1.png';
  document.getElementById('profilePicLarge').src = savedProfilePic;

  // Update settings name input if present
  const nameInput = document.getElementById('playerNameInput');
  if (nameInput) {
    nameInput.value = state.name || 'Ryoshi';
  }

  const xpPercent = Math.min(100, Math.max(0, ((state.xp - levelStartXP) / levelDelta) * 100));
  document.getElementById('xpFill').style.width = xpPercent + "%";
  document.getElementById('status').innerText = state.status.join(', ') || "None";

  // Update stats
  document.getElementById('strength').innerText = state.stats.strength;
  document.getElementById('intelligence').innerText = state.stats.intelligence;
  document.getElementById('endurance').innerText = state.stats.endurance;
  document.getElementById('willpower').innerText = state.stats.willpower;

  // Update inventory
  document.getElementById('inventory').innerHTML = state.inventory.length ? state.inventory.map(item => `<div>${item}</div>`).join('') : 'No items yet.';

  // Update achievements (placeholder for now)
  document.getElementById('achievements').innerHTML = 'No achievements unlocked yet. Keep completing quests to earn achievements!';

  // Update quest log
  const questsForDate = getQuestLogForDate(state.questLogViewDate);
  const questLogHTML = questsForDate.length > 0 
    ? questsForDate.map(quest => `<div>${quest}</div>`).join('')
    : 'No quests completed.';
  const isToday = state.questLogViewDate === new Date().toDateString();
  const dateDisplay = isToday ? 'Today' : new Date(state.questLogViewDate).toLocaleDateString();
  document.getElementById('questLog').innerHTML = `<strong>${dateDisplay}</strong><div style="margin-top:10px;">${questLogHTML}</div>
    <div style="margin-top:10px;"><button onclick="previousQuestDay()">← Previous Day</button> 
    <button onclick="todayQuestLog()">Today</button> 
    <button onclick="nextQuestDay()">Next Day →</button></div>`;
}

function applyMultiplier(base) {
  let mult = 1;

  if (state.status.includes('fatigue')) mult *= 0.8;
  if (state.status.includes('well_rested')) mult *= 1.2;
  if (state.status.includes('sluggish')) mult *= 0.9;
  if (state.status.includes('penalty')) mult *= 0.75;

  return Math.round(base * mult);
}

function openCharacterModal() {
  document.getElementById('charModal').style.display = 'block';
  document.getElementById('charName').value = state.name || 'Ryoshi';
  const classVal = state.charClass || 'productivity';
  document.querySelector(`input[name="charClass"][value="${classVal}"]`).checked = true;
}

function closeCharacterModal() {
  document.getElementById('charModal').style.display = 'none';
}

function createCharacter(e) {
  e.preventDefault();
  const name = document.getElementById('charName').value.trim() || 'Ryoshi';
  const charClass = document.querySelector('input[name="charClass"]:checked').value;

  state = defaultState(name, charClass);
  save();
  updateUI();
  checkWarnings();
  generateAI();
  generateDailyTasks(true);
  closeCharacterModal();
}

function openQuestModal(type) {
  const modal = document.getElementById('questModal');
  const title = document.getElementById('modalTitle');
  const form = document.getElementById('questForm');

  title.innerText = type.charAt(0).toUpperCase() + type.slice(1) + ' Quest';
  form.dataset.type = type;
  modal.style.display = 'block';
}

function closeModal() {
  document.getElementById('questModal').style.display = 'none';
  document.getElementById('questForm').reset();
}

document.getElementById('questForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const type = this.dataset.type;
  const desc = document.getElementById('questDesc').value;
  const duration = parseInt(document.getElementById('duration').value);
  const difficulty = document.getElementById('difficulty').value;

  let baseXP = 0;
  let statIncrease = 0;

  switch (type) {
    case 'knowledge':
      baseXP = 8;
      statIncrease = 'intelligence';
      break;
    case 'physical':
      baseXP = 10;
      statIncrease = 'strength';
      break;
    case 'productive':
      baseXP = 6;
      statIncrease = 'willpower';
      break;
    case 'dark':
      baseXP = -5;
      statIncrease = 'endurance';
      break;
  }

  // Adjust XP based on duration and difficulty
  let multiplier = 1;
  if (difficulty === 'medium') multiplier = 1.3;
  else if (difficulty === 'hard') multiplier = 1.6;
  multiplier += (duration / 60) * 0.3;

  let gain = Math.round(baseXP * multiplier);
  gain = applyMultiplier(gain);
  const xpAwarded = addXP(gain);

  state.stats[statIncrease] += Math.floor(duration / 15) + (difficulty === 'hard' ? 1 : difficulty === 'medium' ? 0 : 0);

  // Add to quest log
  logQuestEntry(`${type.charAt(0).toUpperCase() + type.slice(1)}: ${desc} (${duration}min, ${difficulty}) - +${xpAwarded} XP`);

  // Random item reward
  if (Math.random() < 0.3) { // 30% chance
    const items = ['Health Potion', 'Mana Crystal', 'Strength Amulet', 'Wisdom Tome', 'Endurance Ring'];
    const item = items[Math.floor(Math.random() * items.length)];
    state.inventory.push(item);
  }

  state.lastActive = Date.now();

  updateStreak();
  checkWarnings();
  generateAI();

  save();
  updateUI();
  closeModal();
});

function logSleep() {
  let h = parseInt(document.getElementById('sleepInput').value);

  state.status = state.status.filter(s => s !== 'fatigue' && s !== 'well_rested');

  if (h >= 7 && h <= 9) {
    state.status.push('well_rested');
    const xpAwarded = addXP(12);
    state.stats.endurance += 1;
    logQuestEntry(`Rest: Slept ${h} hours - Well rested (+${xpAwarded} XP)`);
  } else if (h < 5) {
    state.status.push('fatigue');
    state.xp -= 8;
    logQuestEntry(`Rest: Slept ${h} hours - Fatigue (-8 XP)`);
  } else {
    logQuestEntry(`Rest: Slept ${h} hours - Neutral`);
  }

  save();
  updateUI();
}

function logFood() {
  const foodInput = document.getElementById('foodInput');
  const food = foodInput.value.trim().toLowerCase();
  if (!food) return;

  let score = FOOD_SCORES[food];
  if (score === undefined) {
    score = evaluateFoodAI(food);
  }

  if (score > 0) {
    const xpAwarded = addXP(score);
    state.status = state.status.filter(s => s !== 'sluggish');
    state.stats.endurance += 1;
    logQuestEntry(`Sustenance: Consumed ${food} (Healthy) - +${xpAwarded} XP`);
  } else if (score < 0) {
    state.xp += score; // Subtract XP directly
    if (!state.status.includes('sluggish')) {
      state.status.push('sluggish');
    }
    logQuestEntry(`Sustenance: Consumed ${food} (Unhealthy) - ${score} XP`);
  } else {
    // Neutral
    const xpAwarded = addXP(3);
    logQuestEntry(`Sustenance: Consumed ${food} (Neutral) - +${xpAwarded} XP`);
  }

  foodInput.value = '';
  save();
  updateUI();
}

function updateStreak() {
  let today = new Date().toDateString();

  if (state.lastDate !== today) {
    let diff = (new Date(today) - new Date(state.lastDate)) / (1000 * 60 * 60 * 24);

    if (diff === 1) state.streak++;
    else if (diff > 1) state.streak = Math.max(0, state.streak - 1);

    state.lastDate = today;
  }
}

function checkWarnings() {
  let hours = (Date.now() - state.lastActive) / (1000 * 60 * 60);
  let warningBox = document.getElementById('warning');

  if (hours > 72) {
    warningBox.innerText = "CRITICAL: System penalty applied";
    warningBox.className = "warning";
    if (!state.status.includes('penalty')) state.status.push('penalty');
  } else if (hours > 48) {
    warningBox.innerText = "Warning: inactivity detected";
    warningBox.className = "warning";
  } else if (hours > 24) {
    warningBox.innerText = "Reminder: take action";
  } else {
    warningBox.innerText = "";
    state.status = state.status.filter(s => s !== 'penalty');
  }
}

function spawnDagger() {
  const dagger = document.createElement('div');
  dagger.className = 'falling-dagger';
  dagger.style.left = `${Math.floor(Math.random() * 90)}vw`;
  dagger.style.animationDuration = `${2.5 + Math.random() * 1.5}s`;
  dagger.style.opacity = `${0.5 + Math.random() * 0.5}`;
  document.body.appendChild(dagger);

  dagger.addEventListener('animationend', () => dagger.remove());
}

function startDaggerStorm() {
  setInterval(spawnDagger, 1200);
}

function generateAI() {
  let ai = document.getElementById('ai');
  let msg = "";

  if (state.level >= 100) {
    msg = "Your power has transcended—Monarch Level achieved.";
  } else if (state.streak >= 10 && state.charClass === 'purification') {
    msg = "Purification discipline is peak. Keep your streak unbroken.";
  } else if (state.charClass === 'productivity' && state.streak >= 5) {
    msg = "Your productivity path is erupting with growth.";
  } else if (state.charClass === 'physical' && state.stats.endurance > state.stats.willpower) {
    msg = "Your physical might pulses stronger each day.";
  } else if (state.level >= 5) {
    msg = "You are becoming a formidable hunter.";
  } else if (state.streak >= 5) {
    msg = "Your consistency is legendary.";
  } else if (state.status.includes('fatigue')) {
    msg = "Rest is essential for a hunter.";
  } else {
    msg = "Continue your journey, hunter.";
  }

  ai.innerText = msg;
}

function enterSleepMode() {
  state.sleepStartTime = Date.now();
  document.getElementById('ai').innerText = "[SYSTEM] Sleep sequence initiated.";
  save();
}

function awaken() {
  state.sleepEndTime = Date.now();
  document.getElementById('ai').innerText = "[SYSTEM] Awakening detected.";
  save();
}

function finalizeAwakening() {
  if (!state.sleepStartTime || !state.sleepEndTime) {
    alert("Sleep start and end times must be set.");
    return;
  }
  const durationMs = state.sleepEndTime - state.sleepStartTime;
  if (durationMs <= 0) {
    alert("Invalid sleep duration.");
    return;
  }
  const hours = durationMs / (1000 * 60 * 60);

  // Clear existing sleep status
  state.status = state.status.filter(s => s !== 'fatigue' && s !== 'well_rested');

  let xpChange = 0;
  let message = "";

  if (hours >= 7 && hours <= 9) {
    state.status.push('well_rested');
    xpChange = 12;
    state.stats.endurance += 1;
    message = "[SYSTEM] Optimal rest achieved. 'Well Rested' buff applied.";
  } else if (hours >= 5 && hours < 7) {
    xpChange = 5;
    message = "[SYSTEM] Adequate rest recorded.";
  } else if (hours < 5) {
    state.status.push('fatigue');
    xpChange = -8;
    message = "[SYSTEM] Insufficient rest detected. 'Fatigue' applied.";
  }

  if (xpChange > 0) {
    addXP(xpChange);
  } else {
    state.xp += xpChange;
  }

  logQuestEntry(`Sleep Timer: ${hours.toFixed(1)} hours - ${xpChange > 0 ? '+' + xpChange : xpChange} XP`);

  // Reset times
  state.sleepStartTime = null;
  state.sleepEndTime = null;

  document.getElementById('ai').innerText = message;
  save();
  updateUI();
}

function newPlayer() {
  const name = prompt('Enter your new character name:', state.name || 'Ryoshi') || 'Ryoshi';
  state = defaultState(name);
  save();
  updateUI();
  checkWarnings();
  generateAI();
}

function resetStats() {
  const { name, charClass } = state;
  state = defaultState(name, charClass);
  state.charClass = charClass;

  save();
  updateUI();
  checkWarnings();
  generateAI();
  generateDailyTasks(true);
}

generateDailyTasks(false);
updateUI();
checkWarnings();
generateAI();
updateTaskUI();
loadTabPreference();
loadUserPreferences();
checkFirstTimeUser();
optimizeForMobile();

// BUTTON CLICK SOUNDS
let audioContext = null;

function initAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }
}

function playClickSound() {
  try {
    initAudioContext();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
  } catch (e) {
    // Fallback: do nothing if Web Audio API not supported
  }
}

function addClickSounds() {
  const buttons = document.querySelectorAll('button, .tab-btn, .theme-option');
  buttons.forEach(button => {
    button.addEventListener('click', playClickSound);
  });
}

addClickSounds();

startDaggerStorm();

// TASK PERSONALIZATION FUNCTIONS
function generatePersonalizedTasks() {
  const goalsInput = document.getElementById('goalsInput').value.trim();
  const achievementsInput = document.getElementById('achievementsInput').value.trim();
  const scheduleInput = document.getElementById('scheduleInput').value.trim();
  const ageInput = Number(document.getElementById('ageInput').value);

  if (!goalsInput || !achievementsInput || !scheduleInput || !ageInput) {
    showNotification('Please fill in all fields including age to generate personalized tasks');
    return;
  }

  if (ageInput < 10 || ageInput > 100) {
    showNotification('Age must be between 10 and 100');
    return;
  }

  // Simulate AI task generation based on user input and age
  const personalizedTasks = generateAITasks(goalsInput, achievementsInput, scheduleInput, ageInput);
  
  // Store preview tasks temporarily
  state.previewTasks = personalizedTasks;
  
  // Show preview
  displayTaskPreview(personalizedTasks);
  
  showNotification('AI has generated your personalized tasks!');
}

function generateAITasks(goals, achievements, schedule, age = 30) {
  const tasks = [];
  const today = new Date().toDateString();
  
  // Parse user input for context
  const goalKeywords = extractKeywords(goals.toLowerCase());
  const achievementKeywords = extractKeywords(achievements.toLowerCase());
  const scheduleKeywords = extractKeywords(schedule.toLowerCase());
  
  let taskId = 0;

  // generate specific descriptions for tasks from raw input
  function makeExplicit(label) {
    if (!label.toLowerCase().startsWith('complete')) {
      label = 'Complete ' + label[0].toLowerCase() + label.slice(1);
    }
    return label.replace(/\s+/g, ' ').trim();
  }

  function addTasksFromList(list, type, category) {
    list.forEach(task => {
      tasks.push({
        id: `personal-${today}-${taskId++}`,
        type,
        label: makeExplicit(task.label),
        reps: task.reps,
        baseXP: task.baseXP,
        done: false,
        category
      });
    });
  }

  // Generate workout routines based on goals
  if (goalKeywords.includes('fit') || goalKeywords.includes('exercise') || goalKeywords.includes('workout') || 
      goalKeywords.includes('strong') || goalKeywords.includes('muscle') || achievementKeywords.includes('exercise')) {
    const workoutTasks = generateWorkoutRoutine(goalKeywords, achievementKeywords, age);
    addTasksFromList(workoutTasks, 'workout', 'fitness');
  }

  // Generate study timetables based on goals
  if (goalKeywords.includes('learn') || goalKeywords.includes('study') || goalKeywords.includes('school') || 
      goalKeywords.includes('exam') || goalKeywords.includes('grade') || achievementKeywords.includes('study') ||
      achievementKeywords.includes('learn')) {
    const studyTasks = generateStudyTimetable(goalKeywords, achievementKeywords, schedule, age);
    addTasksFromList(studyTasks, 'study', 'learning');
  }

  // Generate productivity tasks
  if (goalKeywords.includes('productive') || goalKeywords.includes('work') || goalKeywords.includes('career') || 
      goalKeywords.includes('project') || achievementKeywords.includes('work')) {
    const productivityTasks = generateProductivityTasks(goalKeywords, achievementKeywords);
    addTasksFromList(productivityTasks, 'productive', 'productivity');
  }

  // Generate wellness/habit tasks
  if (goalKeywords.includes('habit') || goalKeywords.includes('routine') || goalKeywords.includes('health') || 
      goalKeywords.includes('mindful') || achievementKeywords.includes('meditate') || 
      achievementKeywords.includes('water') || achievementKeywords.includes('sleep')) {
    const wellnessTasks = generateWellnessTasks(goalKeywords, achievementKeywords);
    addTasksFromList(wellnessTasks, 'habit', 'wellness');
  }

  // If still not explicit enough or under 3, build explicit tasks directly from keywords
  function buildExplicitTasks() {
    const explicitTasks = [];
    const combined = [...new Set([...goalKeywords, ...achievementKeywords, ...scheduleKeywords])];
    if (combined.length > 0) {
      combined.slice(0, 3).forEach(keyword => {
        const label = `Complete a focused session on ${keyword}`;
        explicitTasks.push({ label, reps: 1, baseXP: 9 });
      });
    }
    return explicitTasks;
  }

  while (tasks.length < 3) {
    const missing = 3 - tasks.length;
    const explicit = buildExplicitTasks();
    if (explicit.length > 0) {
      addTasksFromList(explicit.slice(0, missing), 'productive', 'productivity');
    } else {
      // fallback to solid explicit tasks
      const fallback = [
        { label: 'Complete a 30-minute focused goal planning session', reps: 30, baseXP: 11 },
        { label: 'Complete 20 minutes of work on your main priority', reps: 20, baseXP: 10 },
        { label: 'Complete a journaling session for progress analysis', reps: 15, baseXP: 8 }
      ];
      addTasksFromList(fallback.slice(0, missing), 'productive', 'productivity');
    }
  }

  return tasks;
}

function extractKeywords(text) {
  // Simple keyword extraction
  const commonWords = ['the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'an', 'a'];
  const words = text.toLowerCase().split(/\s+/).filter(word => 
    word.length > 2 && !commonWords.includes(word)
  );
  return [...new Set(words)]; // Remove duplicates
}

function generateWorkoutRoutine(goalKeywords, achievementKeywords, age) {
  const routines = [];
  
  // Determine workout focus
  const isStrength = goalKeywords.includes('strength') || goalKeywords.includes('muscle') || goalKeywords.includes('strong');
  const isCardio = goalKeywords.includes('cardio') || goalKeywords.includes('run') || goalKeywords.includes('jog') || achievementKeywords.includes('run');
  const isFlexibility = goalKeywords.includes('flexible') || goalKeywords.includes('yoga') || achievementKeywords.includes('stretch');
  const isWeightLoss = goalKeywords.includes('lose') || goalKeywords.includes('weight') || goalKeywords.includes('slim');
  
  // Age adaptation multipliers
  let intensityFactor = 1;
  let durationFactor = 1;

  // Gender-based intensity (lighter or heavier based on user preference)
  if (state.gender === 'male') {
    intensityFactor *= 1.05;
  } else if (state.gender === 'female') {
    intensityFactor *= 0.97;
  } else if (state.gender === 'nonbinary') {
    intensityFactor *= 1.03;
  }

  if (age < 25) {
    intensityFactor = 1.1;
    durationFactor = 1.1;
  } else if (age < 40) {
    intensityFactor = 1.0;
    durationFactor = 1.0;
  } else if (age < 60) {
    intensityFactor = 0.85;
    durationFactor = 0.9;
  } else {
    intensityFactor = 0.7;
    durationFactor = 0.75;
  }

  const adapt = (task) => {
    const adapted = { ...task };
    adapted.reps = Math.max(1, Math.round(adapted.reps * durationFactor));
    adapted.baseXP = Math.max(1, Math.round(adapted.baseXP * intensityFactor));
    return adapted;
  };
  
  if (isStrength) {
    routines.push(
      adapt({ label: 'Upper Body: Push-ups 3x12, Shoulder press 3x10', reps: 1, baseXP: 15 }),
      adapt({ label: 'Lower Body: Squats 3x15, Lunges 3x10 each leg', reps: 1, baseXP: 15 }),
      adapt({ label: 'Core: Planks 3x45s, Russian twists 3x20', reps: 1, baseXP: 12 })
    );
  } else if (isCardio) {
    routines.push(
      adapt({ label: 'Cardio: 30-min brisk walk/jog + 5-min cool down', reps: 30, baseXP: 12 }),
      adapt({ label: 'Intervals: 20-min HIIT (30s sprint, 60s walk)', reps: 20, baseXP: 14 }),
      adapt({ label: 'Active recovery: Light stretching + deep breathing', reps: 10, baseXP: 8 })
    );
  } else if (isFlexibility) {
    routines.push(
      adapt({ label: 'Yoga Flow: Sun salutations 5 rounds', reps: 5, baseXP: 10 }),
      adapt({ label: 'Stretching: Full body stretch routine 20 mins', reps: 20, baseXP: 9 }),
      adapt({ label: 'Mobility: Joint mobility exercises 15 mins', reps: 15, baseXP: 8 })
    );
  } else if (isWeightLoss) {
    routines.push(
      adapt({ label: 'Circuit: Burpees 3x10, Mountain climbers 3x20', reps: 1, baseXP: 14 }),
      adapt({ label: 'Cardio burst: Jump rope or jumping jacks 20 mins', reps: 20, baseXP: 11 }),
      adapt({ label: 'Core finisher: Bicycle crunches 3x20, Leg raises 3x15', reps: 1, baseXP: 10 })
    );
  } else {
    routines.push(
      adapt({ label: 'Full Body: Push-ups 3x10, Squats 3x15, Planks 3x30s', reps: 1, baseXP: 13 }),
      adapt({ label: 'Cardio: 25-min moderate cardio (walk/jog/bike)', reps: 25, baseXP: 10 }),
      adapt({ label: 'Recovery: Light stretching and foam rolling 15 mins', reps: 15, baseXP: 7 })
    );
  }
  
  return routines;
}

function generateStudyTimetable(goalKeywords, achievementKeywords, schedule, age) {
  const timetable = [];
  
  // Determine study focus
  const isMath = goalKeywords.includes('math') || achievementKeywords.includes('math') || achievementKeywords.includes('calculus');
  const isScience = goalKeywords.includes('science') || achievementKeywords.includes('physics') || achievementKeywords.includes('chemistry');
  const isLanguage = goalKeywords.includes('language') || achievementKeywords.includes('english') || achievementKeywords.includes('spanish');
  const isProgramming = goalKeywords.includes('code') || goalKeywords.includes('program') || achievementKeywords.includes('programming');
  const isTestPrep = goalKeywords.includes('exam') || goalKeywords.includes('test') || goalKeywords.includes('sat');
  
  // Parse schedule for available time slots
  const hasMorning = schedule.toLowerCase().includes('morning') || schedule.toLowerCase().includes('early');
  const hasEvening = schedule.toLowerCase().includes('evening') || schedule.toLowerCase().includes('night');
  const hasAfternoon = schedule.toLowerCase().includes('afternoon') || schedule.toLowerCase().includes('after');
  
  // Age-based exam and session adaptation
  let sessionFactor = 1;
  let maxDuration = 70;
  if (age < 25) {
    sessionFactor = 1.05;
    maxDuration = 90;
  } else if (age < 45) {
    sessionFactor = 1.0;
    maxDuration = 75;
  } else if (age < 65) {
    sessionFactor = 0.85;
    maxDuration = 60;
  } else {
    sessionFactor = 0.7;
    maxDuration = 45;
  }
  
  const adapt = (label, reps, baseXP) => ({
    label,
    reps: Math.max(1, Math.min(maxDuration, Math.round(reps * sessionFactor))),
    baseXP: Math.max(1, Math.round(baseXP * sessionFactor))
  });

  
  if (isProgramming) {
    timetable.push(
      adapt('Code Practice: Algorithms & data structures 45 mins', 45, 12),
      adapt('Project Work: Build personal project 60 mins', 60, 15),
      adapt('Review: Debug and refactor existing code 30 mins', 30, 10)
    );
  } else if (isMath) {
    timetable.push(
      adapt('Math Practice: Problem sets and equations 50 mins', 50, 13),
      adapt('Concept Review: Theorems and formulas 40 mins', 40, 11),
      adapt('Application: Word problems and real-world math 30 mins', 30, 9)
    );
  } else if (isScience) {
    timetable.push(
      adapt('Lab Work: Experiments and data analysis 45 mins', 45, 12),
      adapt('Theory Study: Concepts and principles 50 mins', 50, 11),
      adapt('Problem Solving: Science applications 35 mins', 35, 10)
    );
  } else if (isLanguage) {
    timetable.push(
      adapt('Vocabulary: New words and phrases 30 mins', 30, 9),
      adapt('Grammar: Rules and sentence structure 40 mins', 40, 10),
      adapt('Practice: Reading, writing, and conversation 50 mins', 50, 12)
    );
  } else if (isTestPrep) {
    timetable.push(
      adapt('Practice Test: Full timed test section 60 mins', 60, 14),
      adapt('Weak Areas: Targeted review of problem topics 45 mins', 45, 11),
      adapt('Strategy: Test-taking techniques and tips 25 mins', 25, 8)
    );
  } else {
    // General study routine
    timetable.push(
      adapt('Focused Study: Main subject/topic 60 mins', 60, 12),
      adapt('Review Session: Previously learned material 40 mins', 40, 10),
      adapt('Practice/Apply: Exercises and applications 45 mins', 45, 11)
    );
  }
  
  return timetable;
}

function generateProductivityTasks(goalKeywords, achievementKeywords) {
  const tasks = [];
  
  // Determine productivity focus
  const isCreative = goalKeywords.includes('creative') || goalKeywords.includes('art') || goalKeywords.includes('design');
  const isBusiness = goalKeywords.includes('business') || goalKeywords.includes('career') || goalKeywords.includes('professional');
  const isProject = goalKeywords.includes('project') || achievementKeywords.includes('deadline');
  
  if (isCreative) {
    tasks.push(
      { label: 'Creative Work: Focused creation session 75 mins', reps: 75, baseXP: 16 },
      { label: 'Brainstorming: Idea generation and planning 30 mins', reps: 30, baseXP: 9 },
      { label: 'Refinement: Edit and improve work 45 mins', reps: 45, baseXP: 12 }
    );
  } else if (isBusiness) {
    tasks.push(
      { label: 'Deep Work: High-priority business tasks 90 mins', reps: 90, baseXP: 18 },
      { label: 'Communication: Emails and meetings prep 45 mins', reps: 45, baseXP: 11 },
      { label: 'Planning: Goal setting and strategy 30 mins', reps: 30, baseXP: 10 }
    );
  } else if (isProject) {
    tasks.push(
      { label: 'Project Sprint: Intensive work block 80 mins', reps: 80, baseXP: 17 },
      { label: 'Progress Check: Review milestones and adjust 25 mins', reps: 25, baseXP: 8 },
      { label: 'Documentation: Update notes and progress logs 30 mins', reps: 30, baseXP: 9 }
    );
  } else {
    tasks.push(
      { label: 'Deep Focus: Uninterrupted work session 70 mins', reps: 70, baseXP: 15 },
      { label: 'Task Management: Organize and prioritize 35 mins', reps: 35, baseXP: 10 },
      { label: 'Review & Plan: Assess progress and plan next steps 40 mins', reps: 40, baseXP: 11 }
    );
  }
  
  return tasks;
}

function generateWellnessTasks(goalKeywords, achievementKeywords) {
  const tasks = [];
  
  // Determine wellness focus
  const isMeditation = achievementKeywords.includes('meditate') || goalKeywords.includes('mindful');
  const isHydration = achievementKeywords.includes('water') || goalKeywords.includes('hydrate');
  const isSleep = achievementKeywords.includes('sleep') || goalKeywords.includes('rest');
  const isNutrition = goalKeywords.includes('eat') || goalKeywords.includes('food') || goalKeywords.includes('diet');
  
  if (isMeditation) {
    tasks.push(
      { label: 'Mindfulness: 20-min meditation session', reps: 20, baseXP: 10 },
      { label: 'Breathing: Deep breathing exercises 10 mins', reps: 10, baseXP: 6 },
      { label: 'Gratitude: Write 3 things you\'re grateful for', reps: 1, baseXP: 5 }
    );
  } else if (isHydration) {
    tasks.push(
      { label: 'Hydration: Drink 8 glasses of water throughout day', reps: 8, baseXP: 6 },
      { label: 'Water Reminder: Set hourly water intake goals', reps: 1, baseXP: 4 },
      { label: 'Hydration Check: Monitor daily water consumption', reps: 1, baseXP: 5 }
    );
  } else if (isSleep) {
    tasks.push(
      { label: 'Sleep Prep: Wind-down routine 30 mins before bed', reps: 30, baseXP: 8 },
      { label: 'Sleep Quality: Maintain consistent sleep schedule', reps: 1, baseXP: 7 },
      { label: 'Rest Recovery: Take short restorative breaks', reps: 15, baseXP: 6 }
    );
  } else if (isNutrition) {
    tasks.push(
      { label: 'Meal Prep: Plan and prepare healthy meals', reps: 60, baseXP: 12 },
      { label: 'Nutrition Tracking: Log daily food intake', reps: 1, baseXP: 7 },
      { label: 'Healthy Choice: Make conscious eating decisions', reps: 1, baseXP: 8 }
    );
  } else {
    tasks.push(
      { label: 'Wellness Routine: Daily self-care activities', reps: 30, baseXP: 9 },
      { label: 'Mindful Moment: Take time for reflection', reps: 15, baseXP: 7 },
      { label: 'Health Check: Monitor energy and well-being', reps: 1, baseXP: 6 }
    );
  }
  
  return tasks;
}

function displayTaskPreview(tasks) {
  const previewContainer = document.getElementById('taskPreviewContent');
  const previewSection = document.getElementById('aiTaskPreview');
  
  if (!tasks.length) {
    previewContainer.innerHTML = '<p>No tasks generated. Please try different inputs.</p>';
    previewSection.style.display = 'none';
    return;
  }
  
  // Apply current level scaling for preview
  const levelGrowth = Math.max(0, state.level - 5);
  const levelFactor = 1 + (levelGrowth * 0.06);
  const xpBoost = 1 + (levelGrowth * 0.05);
  
  const scaledTasks = tasks.map(task => ({
    ...task,
    reps: Math.min(100, Math.floor(task.reps * levelFactor)),
    baseXP: Math.max(1, Math.round(task.baseXP * xpBoost))
  }));
  
  previewContainer.innerHTML = scaledTasks.map(task => {
    const categoryColors = {
      fitness: '#00ff88',
      learning: '#0088ff',
      productivity: '#ff8800',
      wellness: '#ff0088',
      routine: '#8800ff'
    };
    
    const color = categoryColors[task.category] || '#00aaff';
    return `<div class="task-item" style="border-left: 4px solid ${color};">
      <strong>${task.label}</strong> (${task.reps} ${task.reps === 1 ? 'unit' : 'units'}) - XP: ${task.baseXP}
      <span style="color: ${color}; font-size: 12px;">[${task.category}]</span>
    </div>`;
  }).join('');
  
  previewSection.style.display = 'block';
}

function applyPersonalizedTasks() {
  if (!state.previewTasks || !state.previewTasks.length) {
    showNotification('No tasks to apply. Generate tasks first.');
    return;
  }
  
  // Save personalized tasks template for future use
  state.personalizedTasks = state.previewTasks.map(task => ({
    type: task.type,
    label: task.label,
    reps: task.reps,
    baseXP: task.baseXP,
    category: task.category
  }));
  
  // Replace current tasks with personalized ones
  state.tasks = state.previewTasks.map(task => ({ ...task })); // Deep copy
  state.charClass = 'personalized'; // Mark as using personalized tasks
  
  // Clear preview
  state.previewTasks = null;
  document.getElementById('aiTaskPreview').style.display = 'none';
  
  // Update UI
  updateTaskUI();
  save();
  
  // Clear form inputs
  document.getElementById('goalsInput').value = '';
  document.getElementById('achievementsInput').value = '';
  document.getElementById('scheduleInput').value = '';
  
  showNotification('Personalized tasks applied! Check the Activities tab.');
}