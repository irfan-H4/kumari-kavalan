document.addEventListener('DOMContentLoaded', function() {
    // Get UI elements
    const complaintBtn = document.getElementById('complaintBtn');
    const emergencyBtn = document.getElementById('emergencyBtn');
    const translationBtn = document.getElementById('translationBtn');
    const guidanceBtn = document.getElementById('guidanceBtn');
    const featureContent = document.getElementById('feature-content');
    const langButtons = document.querySelectorAll('.language-selector button');
    
    // API base URL - change this if needed
    const API_BASE_URL = 'http://localhost:5000/api';
    
    // Current language
    let currentLang = 'en';
    
    // Language selector
    langButtons.forEach(button => {
        button.addEventListener('click', function() {
            langButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            currentLang = this.getAttribute('data-lang');
            // Here you would update the UI text based on the selected language
        });
    });
    
    // Feature 1: File a Complaint
    complaintBtn.addEventListener('click', function() {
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
        
        document.getElementById('complaintForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const complaint = document.getElementById('complaint').value;
            
            // Submit to API
            fetch(`${API_BASE_URL}/submit-complaint`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name,
                    phone,
                    complaint,
                    timestamp: new Date().toISOString()
                })
            })
            .then(response => response.json())
            .then(data => {
                if (data.status === 'success') {
                    featureContent.innerHTML = `
                        <div class="success-message">
                            <h2>Thank You!</h2>
                            <p>Your complaint has been submitted successfully.</p>
                            <button onclick="location.reload()">Return to Home</button>
                        </div>
                    `;
                } else {
                    throw new Error(data.message || 'Failed to submit complaint');
                }
            })
            .catch(error => {
                featureContent.innerHTML = `
                    <div class="error-message">
                        <h2>Error</h2>
                        <p>${error.message}</p>
                        <button onclick="document.getElementById('complaintBtn').click()">Try Again</button>
                    </div>
                `;
            });
        });
    });
    
    // Feature 2: Emergency Call
    emergencyBtn.addEventListener('click', function() {
        featureContent.innerHTML = `
            <h2>Emergency Call</h2>
            <form id="emergencyForm">
                <div>
                    <label for="emergency-name">Your Name:</label>
                    <input type="text" id="emergency-name" required>
                </div>
                <div>
                    <label for="emergency-phone">Phone Number to Call:</label>
                    <input type="tel" id="emergency-phone" value="100" required>
                </div>
                <div>
                    <label for="emergency-details">Emergency Details:</label>
                    <textarea id="emergency-details" rows="3"></textarea>
                </div>
                <button type="submit">Make Emergency Call</button>
            </form>
        `;
        
        document.getElementById('emergencyForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('emergency-name').value;
            const phone = document.getElementById('emergency-phone').value;
            const details = document.getElementById('emergency-details').value;
            
            // Submit to API
            fetch(`${API_BASE_URL}/emergency-call`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name,
                    phone,
                    details,
                    timestamp: new Date().toISOString()
                })
            })
            .then(response => response.json())
            .then(data => {
                if (data.status === 'success') {
                    featureContent.innerHTML = `
                        <div class="success-message">
                            <h2>Emergency Call Initiated</h2>
                            <p>Your emergency call has been logged. An officer will contact you shortly.</p>
                            <button onclick="location.reload()">Return to Home</button>
                        </div>
                    `;
                } else {
                    throw new Error(data.message || 'Failed to initiate call');
                }
            })
            .catch(error => {
                featureContent.innerHTML = `
                    <div class="error-message">
                        <h2>Error</h2>
                        <p>${error.message}</p>
                        <button onclick="document.getElementById('emergencyBtn').click()">Try Again</button>
                    </div>
                `;
            });
        });
    });
    
    // Feature 3: Translation Service
    translationBtn.addEventListener('click', function() {
        featureContent.innerHTML = `
            <h2>Translation Service</h2>
            <form id="translationForm">
                <div>
                    <label for="original-text">Enter Text to Translate:</label>
                    <textarea id="original-text" rows="4" required></textarea>
                </div>
                <div>
                    <label for="target-language">Target Language:</label>
                    <select id="target-language">
                        <option value="en" ${currentLang === 'ta' ? 'selected' : ''}>English</option>
                        <option value="ta" ${currentLang === 'en' ? 'selected' : ''}>Tamil</option>
                    </select>
                </div>
                <button type="submit">Translate</button>
            </form>
            <div id="translation-result" style="margin-top: 20px;"></div>
        `;
        
        document.getElementById('translationForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const text = document.getElementById('original-text').value;
            const targetLang = document.getElementById('target-language').value;
            
            // Submit to API
            fetch(`${API_BASE_URL}/translate`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    text,
                    target_language: targetLang
                })
            })
            .then(response => response.json())
            .then(data => {
                if (data.status === 'success') {
                    document.getElementById('translation-result').innerHTML = `
                        <div class="success-message">
                            <h3>Translation Result</h3>
                            <div>
                                <strong>Original (${data.target_language === 'ta' ? 'English' : 'Tamil'}):</strong>
                                <p>${data.original_text}</p>
                            </div>
                            <div>
                                <strong>Translated (${data.target_language === 'ta' ? 'Tamil' : 'English'}):</strong>
                                <p>${data.translated_text}</p>
                            </div>
                        </div>
                    `;
                } else {
                    throw new Error(data.message || 'Failed to translate');
                }
            })
            .catch(error => {
                document.getElementById('translation-result').innerHTML = `
                    <div class="error-message">
                        <h3>Translation Error</h3>
                        <p>${error.message}</p>
                    </div>
                `;
            });
        });
    });
    
    // Feature 4: Area Guidance
    guidanceBtn.addEventListener('click', function() {
        featureContent.innerHTML = `
            <h2>Area Guidance</h2>
            <p>Loading nearby important locations...</p>
        `;
        
        // Fetch area guidance data
        fetch(`${API_BASE_URL}/area-guidance`)
            .then(response => response.json())
            .then(data => {
                if (data.status === 'success' && data.locations) {
                    let locationsHtml = '';
                    
                    data.locations.forEach(location => {
                        locationsHtml += `
                            <div class="location-card">
                                <h3>${location.name}</h3>
                                <p><strong>Address:</strong> ${location.address}</p>
                                <p><strong>Phone:</strong> ${location.phone}</p>
                                <p><strong>Type:</strong> ${location.type.charAt(0).toUpperCase() + location.type.slice(1)}</p>
                            </div>
                        `;
                    });
                    
                    featureContent.innerHTML = `
                        <h2>Area Guidance</h2>
                        <p>Important locations near you:</p>
                        <div class="locations-grid">
                            ${locationsHtml}
                        </div>
                        <button onclick="location.reload()" style="margin-top:20px;">Return to Home</button>
                    `;
                    
                    // Add CSS for the grid
                    const style = document.createElement('style');
                    style.textContent = `
                        .locations-grid {
                            display: grid;
                            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
                            gap: 15px;
                            margin-top: 20px;
                        }
                        .location-card {
                            border: 1px solid #ddd;
                            border-radius: 5px;
                            padding: 15px;
                            background-color: #f9f9f9;
                        }
                    `;
                    document.head.appendChild(style);
                } else {
                    throw new Error(data.message || 'Failed to load locations');
                }
            })
            .catch(error => {
                featureContent.innerHTML = `
                    <div class="error-message">
                        <h2>Error</h2>
                        <p>${error.message}</p>
                        <button onclick="document.getElementById('guidanceBtn').click()">Try Again</button>
                    </div>
                `;
            });
    });
});