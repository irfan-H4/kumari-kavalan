// Firebase configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "your-project.firebaseapp.com",
  databaseURL: "https://your-project.firebaseio.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

document.addEventListener('DOMContentLoaded', () => {
  // Button elements
  const complaintBtn = document.getElementById('complaintBtn');
  const emergencyBtn = document.getElementById('emergencyBtn');
  const translationBtn = document.getElementById('translationBtn');
  const guidanceBtn = document.getElementById('guidanceBtn');
  const featureContent = document.getElementById('feature-content');
  
  // Event listeners
  complaintBtn.addEventListener('click', () => {
    featureContent.innerHTML = `
      <h2>File a Complaint</h2>
      <form id="complaintForm">
        <div>
          <label for="name">Your Name:</label>
          <input type="text" id="name" required>
        </div>
        <div>
          <label for="phone">Phone Number:</label>
          <input type="tel" id="phone">
        </div>
        <div>
          <label for="complaint">Complaint Details:</label>
          <textarea id="complaint" rows="5" required></textarea>
        </div>
        <button type="submit">Submit Complaint</button>
      </form>
    `;
    
    document.getElementById('complaintForm').addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name').value;
      const phone = document.getElementById('phone').value;
      const complaint = document.getElementById('complaint').value;
      
      // Initialize Firebase
      firebase.initializeApp(firebaseConfig);
      const database = firebase.database();
      
      // Write directly to Firebase Database
      database.ref('complaints').push({
        name: name,
        phone: phone,
        complaint: complaint,
        timestamp: new Date().toISOString(),
        status: 'new'
      }).then(() => {
        featureContent.innerHTML = `
          <div class="success-message">
            <h2>Thank you!</h2>
            <p>Your complaint has been submitted successfully.</p>
            <button onclick="window.location.reload()">Return to Home</button>
          </div>
        `;
      }).catch(error => {
        console.error('Error:', error);
        featureContent.innerHTML = `
          <div class="error-message">
            <h2>Error</h2>
            <p>Failed to submit your complaint. Please try again.</p>
            <button onclick="showComplaintForm()">Try Again</button>
          </div>
        `;
      });
    });
  });
  
  emergencyBtn.addEventListener('click', () => {
    featureContent.innerHTML = '<h2>Emergency Call</h2><p>Emergency call feature will be implemented soon.</p>';
  });
  
  translationBtn.addEventListener('click', () => {
    featureContent.innerHTML = '<h2>Translation Service</h2><p>Translation service will be implemented soon.</p>';
  });
  
  guidanceBtn.addEventListener('click', () => {
    featureContent.innerHTML = '<h2>Area Guidance</h2><p>Area guidance feature will be implemented soon.</p>';
  });
});
