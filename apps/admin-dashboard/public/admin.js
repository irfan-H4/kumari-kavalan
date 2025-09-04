document.addEventListener('DOMContentLoaded', function() {
    // Firebase configuration - replace with your project's config
    const firebaseConfig = {
        apiKey: "YOUR_API_KEY",
        authDomain: "your-project-id.firebaseapp.com",
        databaseURL: "https://your-project-id.firebaseio.com",
        projectId: "your-project-id",
        storageBucket: "your-project-id.appspot.com",
        messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
        appId: "YOUR_APP_ID"
    };
    
    // Initialize Firebase
    firebase.initializeApp(firebaseConfig);
    
    // DOM Elements
    const userDisplay = document.getElementById('user-display');
    const loginBtn = document.getElementById('login-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const complaintsList = document.getElementById('complaints-list');
    const callsList = document.getElementById('calls-list');
    const statusFilter = document.getElementById('status-filter');
    const searchInput = document.getElementById('search-input');
    const settingsForm = document.getElementById('settings-form');
    const statsTotalComplaints = document.getElementById('total-complaints');
    const statsNewComplaints = document.getElementById('new-complaints');
    const statsTotalCalls = document.getElementById('total-calls');
    const statsResolutionRate = document.getElementById('resolution-rate');
    
    // Auth state observer
    firebase.auth().onAuthStateChanged(function(user) {
        if (user) {
            // User is signed in
            userDisplay.textContent = user.email;
            loginBtn.style.display = 'none';
            logoutBtn.style.display = 'inline-block';
            
            // Load data
            loadComplaints();
            loadEmergencyCalls();
            loadStatistics();
        } else {
            // User is signed out
            userDisplay.textContent = 'Not logged in';
            loginBtn.style.display = 'inline-block';
            logoutBtn.style.display = 'none';
            
            // Clear data
            complaintsList.innerHTML = '<tr><td colspan="6" class="loading">Please log in to view complaints</td></tr>';
            callsList.innerHTML = '<tr><td colspan="6" class="loading">Please log in to view emergency calls</td></tr>';
            
            // Reset stats
            statsTotalComplaints.textContent = '-';
            statsNewComplaints.textContent = '-';
            statsTotalCalls.textContent = '-';
            statsResolutionRate.textContent = '-';
        }
    });
    
    // Login function
    loginBtn.addEventListener('click', function() {
        const email = prompt('Enter your email:');
        const password = prompt('Enter your password:');
        
        if (email && password) {
            firebase.auth().signInWithEmailAndPassword(email, password)
                .catch(function(error) {
                    alert('Login failed: ' + error.message);
                });
        }
    });
    
    // Logout function
    logoutBtn.addEventListener('click', function() {
        firebase.auth().signOut();
    });
    
    // Tab switching
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons and tab contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked button and corresponding tab content
            this.classList.add('active');
            const tabId = this.getAttribute('data-tab') + '-tab';
            document.getElementById(tabId).classList.add('active');
            
            // Refresh data if needed
            if (tabId === 'complaints-tab') {
                loadComplaints();
            } else if (tabId === 'emergency-calls-tab') {
                loadEmergencyCalls();
            } else if (tabId === 'statistics-tab') {
                loadStatistics();
            }
        });
    });
    
    // Load complaints from Firebase
    function loadComplaints() {
        if (!firebase.auth().currentUser) return;
        
        complaintsList.innerHTML = '<tr><td colspan="6" class="loading">Loading complaints...</td></tr>';
        
        const complaintsRef = firebase.database().ref('/complaints');
        complaintsRef.on('value', function(snapshot) {
            if (!snapshot.exists()) {
                complaintsList.innerHTML = '<tr><td colspan="6" class="loading">No complaints found</td></tr>';
                return;
            }
            
            complaintsList.innerHTML = '';
            let complaints = [];
            
            snapshot.forEach(function(childSnapshot) {
                const complaint = childSnapshot.val();
                complaint.id = childSnapshot.key;
                complaints.push(complaint);
            });
            
            // Sort by timestamp (newest first)
            complaints.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
            
            // Apply filters
            const statusValue = statusFilter.value;
            const searchValue = searchInput.value.toLowerCase();
            
            complaints = complaints.filter(complaint => {
                // Status filter
                if (statusValue !== 'all' && complaint.status !== statusValue) {
                    return false;
                }
                
                // Search filter
                if (searchValue && !complaint.name.toLowerCase().includes(searchValue) && 
                    !complaint.complaint.toLowerCase().includes(searchValue)) {
                    return false;
                }
                
                return true;
            });
            
            if (complaints.length === 0) {
                complaintsList.innerHTML = '<tr><td colspan="6" class="loading">No matching complaints found</td></tr>';
                return;
            }
            
            // Create table rows
            complaints.forEach(complaint => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${formatDate(complaint.timestamp)}</td>
                    <td>${escapeHtml(complaint.name)}</td>
                    <td>${escapeHtml(complaint.phone || '-')}</td>
                    <td>${escapeHtml(complaint.complaint)}</td>
                    <td>
                        <select class="status-select" data-id="${complaint.id}">
                            <option value="new" ${complaint.status === 'new' ? 'selected' : ''}>New</option>
                            <option value="in-progress" ${complaint.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
                            <option value="resolved" ${complaint.status === 'resolved' ? 'selected' : ''}>Resolved</option>
                        </select>
                    </td>
                    <td>
                        <button class="action-btn delete-btn" data-id="${complaint.id}">Delete</button>
                    </td>
                `;
                complaintsList.appendChild(row);
            });
            
            // Add event listeners
            document.querySelectorAll('.status-select').forEach(select => {
                select.addEventListener('change', function() {
                    updateComplaintStatus(this.getAttribute('data-id'), this.value);
                });
            });
            
            document.querySelectorAll('.delete-btn').forEach(button => {
                button.addEventListener('click', function() {
                    deleteComplaint(this.getAttribute('data-id'));
                });
            });
        });
    }
    
    // Load emergency calls
    function loadEmergencyCalls() {
        if (!firebase.auth().currentUser) return;
        
        callsList.innerHTML = '<tr><td colspan="6" class="loading">Loading emergency calls...</td></tr>';
        
        const callsRef = firebase.database().ref('/calls');
        callsRef.on('value', function(snapshot) {
            if (!snapshot.exists()) {
                callsList.innerHTML = '<tr><td colspan="6" class="loading">No emergency calls found</td></tr>';
                return;
            }
            
            callsList.innerHTML = '';
            let calls = [];
            
            snapshot.forEach(function(childSnapshot) {
                const call = childSnapshot.val();
                call.id = childSnapshot.key;
                calls.push(call);
            });
            
            // Sort by timestamp (newest first)
            calls.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
            
            // Create table rows
            calls.forEach(call => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${formatDate(call.timestamp)}</td>
                    <td>${escapeHtml(call.name)}</td>
                    <td>${escapeHtml(call.phone)}</td>
                    <td>${escapeHtml(call.details || '-')}</td>
                    <td>${call.status || 'initiated'}</td>
                    <td>
                        <button class="action-btn delete-btn" data-id="${call.id}">Delete</button>
                    </td>
                `;
                callsList.appendChild(row);
            });
            
            // Add event listeners for delete buttons
            document.querySelectorAll('#calls-list .delete-btn').forEach(button => {
                button.addEventListener('click', function() {
                    deleteCall(this.getAttribute('data-id'));
                });
            });
        });
    }
    
    // Load statistics
    function loadStatistics() {
        if (!firebase.auth().currentUser) return;
        
        // Complaints statistics
        const complaintsRef = firebase.database().ref('/complaints');
        complaintsRef.once('value').then(function(snapshot) {
            let totalComplaints = 0;
            let newComplaints = 0;
            let resolvedComplaints = 0;
            
            if (snapshot.exists()) {
                snapshot.forEach(function(childSnapshot) {
                    const status = childSnapshot.val().status;
                    totalComplaints++;
                    
                    if (status === 'new') {
                        newComplaints++;
                    } else if (status === 'resolved') {
                        resolvedComplaints++;
                    }
                });
            }
            
            statsTotalComplaints.textContent = totalComplaints;
            statsNewComplaints.textContent = newComplaints;
            
            // Calculate resolution rate
            const resolutionRate = totalComplaints > 0 ? Math.round((resolvedComplaints / totalComplaints) * 100) : 0;
            statsResolutionRate.textContent = resolutionRate + '%';
        });
        
        // Emergency calls statistics
        const callsRef = firebase.database().ref('/calls');
        callsRef.once('value').then(function(snapshot) {
            let totalCalls = 0;
            
            if (snapshot.exists()) {
                snapshot.forEach(function() {
                    totalCalls++;
                });
            }
            
            statsTotalCalls.textContent = totalCalls;
        });
    }
    
    // Update complaint status
    function updateComplaintStatus(id, status) {
        firebase.database().ref(`/complaints/${id}`).update({ status: status })
            .then(() => {
                console.log('Complaint status updated successfully');
            })
            .catch(error => {
                console.error('Error updating complaint status:', error);
                alert('Failed to update status. Please try again.');
            });
    }
    
    // Delete complaint
    function deleteComplaint(id) {
        if (confirm('Are you sure you want to delete this complaint?')) {
            firebase.database().ref(`/complaints/${id}`).remove()
                .then(() => {
                    console.log('Complaint deleted successfully');
                })
                .catch(error => {
                    console.error('Error deleting complaint:', error);
                    alert('Failed to delete complaint. Please try again.');
                });
        }
    }
    
    // Delete call
    function deleteCall(id) {
        if (confirm('Are you sure you want to delete this emergency call record?')) {
            firebase.database().ref(`/calls/${id}`).remove()
                .then(() => {
                    console.log('Call record deleted successfully');
                })
                .catch(error => {
                    console.error('Error deleting call record:', error);
                    alert('Failed to delete call record. Please try again.');
                });
        }
    }
    
    // Settings form submit
    settingsForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Settings saved successfully!');
    });
    
    // Filter complaints when filters change
    statusFilter.addEventListener('change', loadComplaints);
    searchInput.addEventListener('input', loadComplaints);
    
    // Helper functions
    function formatDate(timestamp) {
        const date = new Date(timestamp);
        return `${date.toLocaleDateString()} ${date.toLocaleTimeString()}`;
    }
    
    function escapeHtml(unsafe) {
        if (!unsafe) return '';
        return unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }
});