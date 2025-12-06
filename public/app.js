// UI Script (define helpers first)

// Router + Section show/hide
function getAllPages(){
  return document.querySelectorAll(".dashboard, .module-detail, .feature-detail");
}

window.showSection = function(sectionId, direction = 'right', pushHash = true) {
  getAllPages().forEach(sec => sec.style.display = 'none');
  const el = document.getElementById(sectionId);
  if (!el) return;
  el.style.display = 'block';
  el.classList.add(sectionId === 'dashboard' ? 'fade-in' : (direction === 'left' ? 'slide-in-left' : 'slide-in-right'));
  setTimeout(()=> el.classList.remove('fade-in','slide-in-right','slide-in-left'), 380);

  // Update hash for browser back support
  if (pushHash) location.hash = '#' + sectionId;

  // Update bottom nav active state
  document.querySelectorAll('.nav-item').forEach(n => {
    const tgt = n.getAttribute('data-target');
    n.classList.toggle('active', tgt === sectionId);
  });
};

// Hash routing
window.addEventListener('hashchange', () => {
  const id = location.hash.replace('#','') || 'dashboard';
  showSection(id, 'left', false);
});

// Splash -> Login
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('splash-screen').style.display = 'none';
    document.getElementById('login-page').style.display = 'flex';
  }, 1500);
});

// Toast notifications
function toast(msg, ms=2800){
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerText = msg;
  document.body.appendChild(t);
  requestAnimationFrame(()=> t.classList.add('show'));
  setTimeout(()=> {
    t.classList.remove('show');
    setTimeout(()=> t.remove(), 320);
  }, ms);
}

// Auth UI toggles
document.addEventListener('click', (e)=>{
  if (e.target.id === 'toggle-auth'){
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('signup-form').style.display = 'block';
  }
  if (e.target.id === 'toggle-login'){
    document.getElementById('signup-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
  }
});

// Bottom nav
document.querySelectorAll('.nav-item').forEach(item=>{
  item.addEventListener('click', ()=>{
    const target = item.getAttribute('data-target');
    showSection(target);
  });
});

// Quick access cards
document.querySelectorAll('.flashcard').forEach(card=>{
  card.addEventListener('click', ()=>{
    const mod = card.getAttribute('data-module');
    showSection(mod+'-module');
  });
});

// Feature item navigation
document.querySelectorAll('.feature-item').forEach(item=>{
  item.addEventListener('click', ()=>{
    const f = item.getAttribute('data-feature');
    showSection(f+'-detail');
  });
});

// Back buttons
document.querySelectorAll('.back-button').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    history.back();
  });
});

// New affirmations
const affirmations = [
  "I trust the strength that lives within my body and mind.",
  "Every day, I choose to honor and love myself fully.",
  "I am worthy of respect just as I am today.",
  "My uniqueness is my greatest gift to the world.",
  "I release doubt and embrace my true potential.",
  "I speak kindly to myself and believe in my power.",
  "My body tells a beautiful story of resilience and growth.",
  "I am learning to love every part of who I am.",
  "I am capable of achieving everything I set my mind to.",
  "I deserve joy, love, and peace in my life.",
  "I meet challenges with courage and grace.",
  "I am more than enough just as I am right now.",
  "I am proud of how far I have come and excited for what's next.",
  "Self-love is a daily practice that I am committed to.",
  "I give myself permission to shine without apology.",
  "I trust my instincts to guide me wisely through life.",
  "I am allowed to set boundaries that protect my well-being.",
  "My worth does not depend on anyone else's approval.",
  "I celebrate my body's strength and beauty every day.",
  "I choose to focus on what empowers me.",
  "I grow stronger and more confident through every experience.",
  "I am deserving of kindness, starting with my own.",
  "I release all negativity that tries to dim my light.",
  "I honor my journey and embrace my progress.",
  "I trust in the timing of my life and my growth.",
  "I am enough; I have enough; I do enough.",
  "I celebrate the boldness and brilliance within me.",
  "I nurture my mind, body, and soul with love and care.",
  "I am open to new possibilities and confident in my path.",
  "Each day, I become more aligned with my true self."
];

document.querySelectorAll('.refresh-affirmation').forEach(b=>{
  b.addEventListener('click', ()=>{
    const target = b.closest('.feature-content-card')?.querySelector('.affirmation-text') || document.querySelector('.affirmation-text');
    if (!target) return;
    target.style.opacity = .3;
    setTimeout(()=>{
      target.textContent = `"${affirmations[Math.floor(Math.random()*affirmations.length)]}"`;
      target.style.opacity = 1;
    }, 200);
  });
});

// Stats fake update
setTimeout(()=>{
  document.querySelectorAll('.progress-fill').forEach(p=>{
    const w = ['70%','85%','60%','80%'][Math.floor(Math.random()*4)];
    p.style.width = w;
  });
}, 600);

// Mental health date
document.getElementById('current-date').textContent =
  new Date().toLocaleDateString('en-IN', { weekday:'long', year:'numeric', month:'long', day:'numeric' });

// Journal save (local only)
document.getElementById('save-journal').addEventListener('click', ()=>{
  const text = document.getElementById('journal-text').value.trim();
  if(!text) return toast('Please write something first.');
  localStorage.setItem('journal-'+new Date().toISOString().slice(0,10), text);
  toast('Journal saved locally.');
});

// Skin quiz
document.getElementById('skin-quiz-submit').addEventListener('click', ()=>{
  // Determine skin type based on answers
  const options = document.querySelectorAll('.quiz-option');
  let answers = [];
  options.forEach(opt => {
    if (opt.classList.contains('selected')) {
      answers.push(opt.textContent);
    }
  });
  
  // Simple skin type determination logic
  let skinType = 'Combination';
  if (answers.includes('Tight and dry')) {
    skinType = 'Dry';
  } else if (answers.includes('Shiny all over')) {
    skinType = 'Oily';
  } else if (answers.includes('Shiny T-zone')) {
    skinType = 'Combination';
  } else if (answers.includes('Balanced')) {
    skinType = 'Normal';
  }
  
  document.getElementById('skin-type-result').textContent = skinType;
  document.getElementById('skin-result').style.display = 'block';
  toast('Skin analysis created.');
});

// Add selection to skin quiz options
document.querySelectorAll('.quiz-option').forEach(option => {
  option.addEventListener('click', () => {
    // Remove selection from all options
    document.querySelectorAll('.quiz-option').forEach(opt => {
      opt.classList.remove('selected');
    });
    // Add selection to clicked option
    option.classList.add('selected');
  });
});

// Goals and plan generation
let selectedGoal = 'Skin Glow';
document.querySelectorAll('.goal-card').forEach(g=>{
  g.addEventListener('click', ()=>{
    document.querySelectorAll('.goal-card').forEach(x=>x.classList.remove('selected'));
    g.classList.add('selected'); selectedGoal = g.textContent.trim();
    toast('Goal: '+selectedGoal);
  });
});

document.getElementById('generate-plan').addEventListener('click', ()=>{
  // Just a friendly shuffle demo
  const meals = {
    'Skin Glow': {
      b: ['Oats + berries','Greek yogurt','Smoothie (spinach+banana)'],
      l: ['Quinoa bowl','Lentil salad','Grilled paneer wrap'],
      d: ['Salmon + veg','Tofu stir fry','Dal + brown rice']
    },
    'Energy': {
      b: ['Eggs + toast','Poha','Upma + nuts'],
      l: ['Chicken rice bowl','Rajma + rice','Khichdi + salad'],
      d: ['Grilled chicken','Chana + roti','Fish curry + rice']
    }
  };
  const set = meals[selectedGoal] || meals['Skin Glow'];
  const pick = (arr)=> arr[Math.floor(Math.random()*arr.length)];
  document.getElementById('meal-breakfast').innerHTML = `<span class="meal-item">${pick(set.b)}</span>`;
  document.getElementById('meal-lunch').innerHTML     = `<span class="meal-item">${pick(set.l)}</span>`;
  document.getElementById('meal-dinner').innerHTML    = `<span class="meal-item">${pick(set.d)}</span>`;
  toast('New meal plan generated.');
});

// Forums + Support threads (local storage)
function renderList(key, containerId){
  const list = JSON.parse(localStorage.getItem(key) || '[]').reverse();
  const el = document.getElementById(containerId);
  el.innerHTML = list.map(t=> `<div class="list-card"><div>${t}</div></div>`).join('') || '<div style="color:#666;">No posts yet.</div>';
}

document.getElementById('post-submit').addEventListener('click', ()=>{
  const v = document.getElementById('post-input').value.trim();
  if(!v) return;
  const key='forum-posts', arr = JSON.parse(localStorage.getItem(key)||'[]'); arr.push(v); localStorage.setItem(key, JSON.stringify(arr));
  document.getElementById('post-input').value='';
  renderList(key, 'post-list'); toast('Posted 🎉');
});

document.getElementById('support-submit').addEventListener('click', ()=>{
  const v = document.getElementById('support-input').value.trim();
  if(!v) return;
  const key='support-posts', arr = JSON.parse(localStorage.getItem(key)||'[]'); arr.push(v); localStorage.setItem(key, JSON.stringify(arr));
  document.getElementById('support-input').value='';
  renderList(key, 'support-list'); toast('Shared 💜');
});

renderList('forum-posts','post-list'); renderList('support-posts','support-list');

// SOS button (floating)
document.getElementById('sos-btn').addEventListener('click', async ()=>{
  if (!confirm('Activate SOS and share your location with trusted contacts?')) return;
  toast('SOS Alert Activated! (demo)');
  try {
    const pos = await new Promise((res, rej)=> navigator.geolocation ?
      navigator.geolocation.getCurrentPosition(res, rej, { enableHighAccuracy:true, timeout:8000 }) :
      rej('No geolocation'));
    console.log('Location', pos.coords.latitude, pos.coords.longitude);
  } catch(e){ console.warn(e); }
});

// SOS page: contacts + test share
const contactsKey='sos-contacts';
function renderContacts(){
  const list = JSON.parse(localStorage.getItem(contactsKey) || '[]');
  const wrap = document.getElementById('contact-list');
  wrap.innerHTML = list.length ? '' : '<div style="color:#666;">No contacts yet.</div>';
  list.forEach((c,i)=>{
    const row = document.createElement('div'); row.className='list-card';
    row.innerHTML = `<div>${c}</div><button class="btn" data-rm="${i}" style="max-width:120px;background:#bbb;">Remove</button>`;
    wrap.appendChild(row);
  });
}

document.getElementById('add-contact').addEventListener('click', ()=>{
  const v = document.getElementById('contact-input').value.trim();
  if(!v) return;
  const arr = JSON.parse(localStorage.getItem(contactsKey)||'[]'); arr.push(v);
  localStorage.setItem(contactsKey, JSON.stringify(arr)); document.getElementById('contact-input').value='';
  renderContacts(); toast('Contact added.');
});

document.getElementById('contact-list').addEventListener('click', (e)=>{
  const idx = e.target.getAttribute('data-rm'); if(idx===null) return;
  const arr = JSON.parse(localStorage.getItem(contactsKey)||'[]'); arr.splice(Number(idx),1);
  localStorage.setItem(contactsKey, JSON.stringify(arr)); renderContacts(); toast('Removed.');
});

document.getElementById('test-sos').addEventListener('click', async ()=>{
  let text = 'SOS from SHEconnects. I need help. My approximate location will be shared.';
  if (navigator.share) {
    try { await navigator.share({ text }); toast('Shared via system share.'); } catch(e){}
  } else {
    location.href = `mailto:?subject=SOS&body=${encodeURIComponent(text)}`;
  }
});

renderContacts();

// Live location
let watchId = null;
document.getElementById('start-location').addEventListener('click', ()=>{
  if (!('geolocation' in navigator)) return toast('Geolocation not supported.');
  watchId = navigator.geolocation.watchPosition(
    (pos)=> { document.getElementById('location-output').textContent = `Location: ${pos.coords.latitude.toFixed(5)}, ${pos.coords.longitude.toFixed(5)}`; },
    (err)=> { toast('Location error: '+err.message); },
    { enableHighAccuracy:true, maximumAge:2000, timeout:10000 }
  );
  toast('Live location started.');
});

document.getElementById('stop-location').addEventListener('click', ()=>{
  if (watchId!=null) { navigator.geolocation.clearWatch(watchId); watchId=null; toast('Live location stopped.'); }
});

document.getElementById('share-location').addEventListener('click', async ()=>{
  const txt = document.getElementById('location-output').textContent.replace('Location: ','');
  const url = `https://maps.google.com/?q=${encodeURIComponent(txt)}`;
  if (navigator.share) {
    try { await navigator.share({ title:'My Location', text:'Here is my current location', url }); } catch(e){}
  } else {
    prompt('Copy this link and share:', url);
  }
});

// AI Chat UI
function chatAdd(sender, msg){
  const w = document.getElementById('chat-window');
  const b = document.createElement('div');
  b.style.margin = '6px 0';
  b.innerHTML = `<div style="display:inline-block; max-width:85%; padding:8px 12px; border-radius:12px; background:${sender==='me'?'#e6d5f5':'#fff'}; box-shadow:var(--shadow);">${msg}</div>`;
  b.style.textAlign = sender==='me' ? 'right' : 'left';
  w.appendChild(b); w.scrollTop = w.scrollHeight;
}

document.getElementById('chat-send').addEventListener('click', ()=>{
  const inp = document.getElementById('chat-input'); const v = inp.value.trim(); if(!v) return;
  chatAdd('me', v); inp.value='';
  setTimeout(()=> chatAdd('bot','Thanks for sharing. I\'m here for you. 💜'), 500);
});

// Water reminder functionality
let waterGlasses = 0;
const waterGoal = 8;

function updateWaterProgress() {
  const progress = (waterGlasses / waterGoal) * 100;
  document.getElementById('water-progress').style.width = `${progress}%`;
  document.getElementById('water-consumed').textContent = waterGlasses;
  document.getElementById('water-goal').textContent = waterGoal;
  
  if (waterGlasses >= waterGoal) {
    toast('Great job! You\'ve reached your daily water goal! 💧');
  }
}

document.getElementById('add-water').addEventListener('click', () => {
  if (waterGlasses < waterGoal) {
    waterGlasses++;
    updateWaterProgress();
    toast(`Glass ${waterGlasses} added! Keep going! 💧`);
  } else {
    toast('You\'ve already reached your daily goal!');
  }
});

// Initialize water progress
updateWaterProgress();

// Fitness plan tabs
document.querySelectorAll('.plan-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    // Remove active class from all tabs
    document.querySelectorAll('.plan-tab').forEach(t => t.classList.remove('active'));
    // Add active class to clicked tab
    tab.classList.add('active');
    
    // Hide all plan contents
    document.querySelectorAll('.plan-content').forEach(content => content.classList.remove('active'));
    // Show corresponding plan content
    const plan = tab.getAttribute('data-plan');
    document.getElementById(`${plan}-plan`).classList.add('active');
  });
});

// Initial route
if (location.hash) showSection(location.hash.replace('#',''), 'right', false);
else showSection('dashboard', 'right', false);

// Firebase (module) with crash guards
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getAnalytics, isSupported } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-analytics.js";
import { getFirestore, collection, getDocs, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCBWAkXDMuSneXopLPryuV4_97J9TkQtwA",
  authDomain: "sheconnects-d4378.firebaseapp.com",
  projectId: "sheconnects-d4378",
  storageBucket: "sheconnects-d4378.appspot.com",
  messagingSenderId: "171479862895",
  appId: "1:171479862895:web:e7c338c630c2d80358479a",
  measurementId: "G-7ZQF2BLJRM"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

try {
  const supported = await isSupported();
  if (supported) getAnalytics(app);
} catch (e) {
  console.warn('Analytics not available here:', e?.message || e);
}

const auth = getAuth(app);

// Expose helpers for buttons
Object.assign(window, {
  firebaseAuth: auth,
  firebaseSignIn: signInWithEmailAndPassword,
  firebaseSignUp: createUserWithEmailAndPassword,
  firebaseSignOut: signOut
});

// UI helpers
function showErr(msg){
  const el = document.getElementById('error-message');
  el.textContent = msg; el.style.display = 'block';
  setTimeout(()=> el.style.display = 'none', 5000);
}

function clearAuthFields(){
  ['email','password','signup-email','signup-password','signup-confirm'].forEach(id=>{
    const el = document.getElementById(id); if(el) el.value = '';
  });
}

// Login
document.getElementById('login-btn').addEventListener('click', async function(){
  const email = document.getElementById('email').value.trim();
  const pass  = document.getElementById('password').value.trim();
  if (!email || !pass) return showErr('Please enter both email and password');
  const original = this.innerHTML; this.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i>'; this.disabled = true;
  try {
    const cred = await signInWithEmailAndPassword(auth, email, pass);
    const user = cred.user;
    document.getElementById('login-page').style.display = 'none';
    document.querySelector('.app-container').style.display = 'block';
    document.getElementById('user-name').textContent = (user.email||'User').split('@')[0];
    window.showSection('dashboard');
    loadDashboardData(user.uid);
  } catch(e) {
    showErr('Login failed: ' + e.message);
  } finally {
    this.innerHTML = original; this.disabled = false;
  }
});

// Signup
document.getElementById('signup-btn').addEventListener('click', async function(){
  const email = document.getElementById('signup-email').value.trim();
  const pass  = document.getElementById('signup-password').value.trim();
  const conf  = document.getElementById('signup-confirm').value.trim();
  if (!email || !pass || !conf) return showErr('Please fill in all fields');
  if (pass !== conf) return showErr('Passwords do not match');
  if (pass.length < 6) return showErr('Password should be at least 6 characters');
  const original = this.innerHTML; this.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i>'; this.disabled = true;
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, pass);
    const user = cred.user;
    document.getElementById('login-page').style.display = 'none';
    document.querySelector('.app-container').style.display = 'block';
    document.getElementById('user-name').textContent = (user.email||'User').split('@')[0];
    window.showSection('dashboard');
    loadDashboardData(user.uid);
  } catch(e) {
    showErr('Signup failed: ' + e.message);
  } finally {
    this.innerHTML = original; this.disabled = false;
  }
});

// Auth state restore
onAuthStateChanged(auth, (user)=>{
  if (user) {
    document.getElementById('splash-screen').style.display = 'none';
    document.getElementById('login-page').style.display = 'none';
    document.querySelector('.app-container').style.display = 'block';
    document.getElementById('user-name').textContent = (user.email||'User').split('@')[0];
    if (!location.hash) window.showSection('dashboard');
    loadDashboardData(user.uid);
  }
});

// Logout
document.getElementById('logout-btn').addEventListener('click', async ()=>{
  try { await signOut(auth); } catch(e){ console.warn(e); }
  document.querySelector('.app-container').style.display = 'none';
  document.getElementById('login-page').style.display = 'flex';
  clearAuthFields();
});

// Load dynamic data from Firestore
async function loadDashboardData(uid) {
  try {
    // Load user stats
    const userDoc = await getDoc(doc(db, "users", uid));
    if (userDoc.exists()) {
      const userData = userDoc.data();
      document.getElementById('streak').textContent = userData.streak || 0;
      document.getElementById('mood').textContent = userData.mood || '0%';
      document.getElementById('connections').textContent = userData.connections || 0;
      document.getElementById('safety').textContent = userData.safetyTips || 0;
      
      // Update progress bars
      document.querySelectorAll('.progress-fill')[0].style.width = `${userData.streakProgress || 0}%`;
      document.querySelectorAll('.progress-fill')[1].style.width = `${userData.moodProgress || 0}%`;
      document.querySelectorAll('.progress-fill')[2].style.width = `${userData.connectionsProgress || 0}%`;
      document.querySelectorAll('.progress-fill')[3].style.width = `${userData.safetyProgress || 0}%`;
    }
    
    // Load affirmations
    const affirmationsSnapshot = await getDocs(collection(db, "wellness", "affirmations"));
    const affirmationsList = [];
    affirmationsSnapshot.forEach((doc) => {
      affirmationsList.push(doc.data().text);
    });
    
    if (affirmationsList.length > 0) {
      const randomAffirmation = affirmationsList[Math.floor(Math.random() * affirmationsList.length)];
      document.querySelector('.affirmation-text').textContent = `"${randomAffirmation}"`;
    }
  } catch (error) {
    console.error("Error loading dashboard data: ", error);
  }
}

// Load dynamic data for safety module
async function loadSafetyData() {
  try {
    // Load helplines
    const helplinesSnapshot = await getDocs(collection(db, "helplines"));
    const helplinesContainer = document.getElementById('helpline-directory-detail');
    let helplinesHTML = '';
    
    helplinesSnapshot.forEach((doc) => {
      const data = doc.data();
      helplinesHTML += `
        <div class="helpline-card">
          <div class="helpline-icon"><i class="fas fa-phone"></i></div>
          <div>
            <div class="helpline-name">${data.name}</div>
            <div class="helpline-number"><a href="tel:${data.number}">${data.number}</a></div>
            <div class="helpline-desc">${data.tags ? data.tags.join(' • ') : ''}</div>
          </div>
        </div>
      `;
    });
    
    if (helplinesHTML) {
      helplinesContainer.innerHTML = helplinesContainer.innerHTML.replace(
        /<div class="helpline-card">.*<\/div>/gs, 
        helplinesHTML
      );
    }
    
    // Load legal rights
    const lawsSnapshot = await getDocs(collection(db, "laws"));
    const lawsContainer = document.querySelector('#legal-rights-detail .feature-content-card ul');
    let lawsHTML = '';
    
    lawsSnapshot.forEach((doc) => {
      const data = doc.data();
      lawsHTML += `
        <li>
          <strong>${data.title}</strong>: ${data.summary}
          ${data.sourceUrl ? `<a href="${data.sourceUrl}" target="_blank" style="display:block;margin-top:5px;">Source</a>` : ''}
        </li>
      `;
    });
    
    if (lawsHTML) {
      lawsContainer.innerHTML = lawsHTML;
    }
  } catch (error) {
    console.error("Error loading safety data: ", error);
  }
}

// Load dynamic data for growth module
async function loadGrowthData() {
  try {
    // Load jobs
    const jobsSnapshot = await getDocs(collection(db, "jobs"));
    const jobsContainer = document.querySelector('#job-board-detail .feature-content-card');
    let jobsHTML = '';
    
    jobsSnapshot.forEach((doc) => {
      const data = doc.data();
      jobsHTML += `
        <div class="list-card">
          <div>
            <strong>${data.title}</strong>
            <div style="font-size:12px;color:#666;">
              ${data.company} • ${data.location}${data.remote ? ' • Remote' : ''}
            </div>
          </div>
          <a class="btn" href="${data.applyUrl}" target="_blank" style="max-width:120px;">Apply</a>
        </div>
      `;
    });
    
    if (jobsHTML) {
      jobsContainer.innerHTML = jobsHTML;
    }
    
    // Load mentors
    const mentorsSnapshot = await getDocs(collection(db, "mentors"));
    const mentorsContainer = document.getElementById('mentor-results');
    let mentorsHTML = '';
    
    mentorsSnapshot.forEach((doc) => {
      const data = doc.data();
      mentorsHTML += `
        <div class="list-card">
          <div>
            <strong>${data.name}</strong>
            <div style="font-size:12px;color:#666;">
              ${data.skills ? data.skills.join(', ') : ''} • ${data.yearsExp} yrs • ${data.city}
            </div>
          </div>
          <button class="btn" style="max-width:140px;">Request</button>
        </div>
      `;
    });
    
    if (mentorsHTML) {
      mentorsContainer.innerHTML = `<h3>Suggested Mentors</h3>${mentorsHTML}`;
      mentorsContainer.style.display = 'block';
    }
  } catch (error) {
    console.error("Error loading growth data: ", error);
  }
}

// Load dynamic data for community module
async function loadCommunityData() {
  try {
    // Load articles
    const articlesSnapshot = await getDocs(collection(db, "articles"));
    const articlesContainer = document.querySelector('#articles-resources-detail .feature-content-card');
    let articlesHTML = '';
    
    articlesSnapshot.forEach((doc) => {
      const data = doc.data();
      articlesHTML += `
        <div class="list-card">
          <div>
            <strong>${data.title}</strong>
            <div style="font-size:12px;color:#666;">${data.summary}</div>
          </div>
          <a class="btn" href="${data.url}" target="_blank" style="max-width:120px;">Read</a>
        </div>
      `;
    });
    
    if (articlesHTML) {
      articlesContainer.innerHTML = articlesHTML;
    }
    
    // Load stories
    const storiesSnapshot = await getDocs(collection(db, "stories"));
    const storiesContainer = document.querySelector('#real-stories-detail .feature-content-card');
    let storiesHTML = '';
    
    storiesSnapshot.forEach((doc) => {
      const data = doc.data();
      if (data.moderated) {
        storiesHTML += `
          <div class="list-card">
            <div>
              <strong>${data.title}</strong>
              <div style="font-size:12px;color:#666;">${data.authorDisplay}</div>
            </div>
            <button class="btn" style="max-width:120px;">Read</button>
          </div>
        `;
      }
    });
    
    if (storiesHTML) {
      storiesContainer.innerHTML = storiesHTML;
    }
  } catch (error) {
    console.error("Error loading community data: ", error);
  }
}

// Event listeners for loading dynamic data
document.querySelector('[data-target="safety-module"]').addEventListener('click', loadSafetyData);
document.querySelector('[data-target="growth-module"]').addEventListener('click', loadGrowthData);
document.querySelector('[data-target="community-module"]').addEventListener('click', loadCommunityData);