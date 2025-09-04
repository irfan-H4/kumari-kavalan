// Replace with your Firebase config
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  databaseURL: "https://your-project.firebaseio.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

document.addEventListener('DOMContentLoaded', () => {
  const loginBtn = document.getElementById('login-btn');
  const logoutBtn = document.getElementById('logout-btn');
  const currentUser = document.getElementById('current-user');
  const tabButtons = document.querySelectorAll('.tab-btn');
  
  // Tab switching
  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Hide all tab contents
      document.querySelectorAll('.tab-content').forEach(tab => {
        tab.style.display = 'none';
      });
      
      // Remove active class from all buttons
      tabButtons.forEach(btn => {
        btn.classList.remove('active');
      });
      
      // Show selected tab and highlight button
      const tabId = button.getAttribute('data-tab');
      document.getElementById(tabId + '-tab').style.display = 'block';
      button.classList.add('active');
    });
  });
  
  // Auth event listener
  firebase.auth().onAuthStateChanged((user) => {
    if (user) {
      // User is signed in
      currentUser.textContent = user.email;
      loginBtn.style.display = 'none';
      logoutBtn.style.display = 'inline-block';
      
      // Load data here when implemented
    } else {
      // User is signed out
      currentUser.textContent = 'Not logged in';
      loginBtn.style.display = 'inline-block';
      logoutBtn.style.display = 'none';
    }
  });
  
  // Login/logout functionality
  loginBtn.addEventListener('click', () => {
    const email = prompt('Enter your email:');
    const password = prompt('Enter your password:');
    
    if (email && password) {
      firebase.auth().signInWithEmailAndPassword(email, password)
        .catch((error) => {
          alert('Login failed: ' + error.message);
        });
    }
  });
  
  logoutBtn.addEventListener('click', () => {
    firebase.auth().signOut();
  });
});
