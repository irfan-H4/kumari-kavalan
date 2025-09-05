# Kumari Kavalan - User Guide

## Project Overview

Kumari Kavalan is a police kiosk application designed to assist citizens with various services including filing complaints, emergency assistance, translation services, and area guidance. This document serves as a comprehensive user guide explaining the project structure and how to develop new features.

## File Structure Explanation

```
kumari-kavalan/
├── firebase-config.js      # Firebase configuration with API keys and connection details
├── firebase.json           # Firebase project settings for deployment
├── apps/
│   ├── admin-dashboard/    # Web application for police administration
│   └── kiosk-app/          # Electron application for public kiosks
│       ├── assets/         # Static resources like images and icons
│       │   ├── icons/      # Application and feature icons
│       │   └── logo.png    # Kumari Kavalan logo
│       ├── services/       # Service modules for external integrations
│       │   └── firebase-service.js  # Handles all Firebase database operations
│       ├── config.json     # Kiosk-specific configuration (location, ID, etc.)
│       ├── index.html      # Main application UI structure
│       ├── main.js         # Electron main process - window management and IPC
│       ├── preload.js      # Secure bridge between renderer and main processes
│       ├── renderer.js     # Frontend logic handling UI interactions
│       ├── styles.css      # Application styling and themes
│       └── package.json    # Dependencies and build scripts
```

## Key Files and Their Purposes

### 1. `firebase-config.js`
Contains Firebase connection details including API keys, project ID, and other configuration needed to connect with Firebase services. This is a crucial file needed for both the kiosk app and admin dashboard to communicate with the backend.

### 2. `apps/kiosk-app/main.js`
The entry point for the Electron kiosk application. Responsible for:
- Creating and managing application windows
- Setting up IPC (Inter-Process Communication) handlers
- Managing kiosk mode settings
- Handling application lifecycle events
- Communicating with Firebase services

### 3. `apps/kiosk-app/preload.js`
Acts as a secure bridge between the renderer process (web page) and the main process (Node.js). Exposes specific API functions to the frontend without giving full Node.js access, maintaining security. This file exposes the `kioskAPI` object used by the renderer.

### 4. `apps/kiosk-app/renderer.js`
Contains all frontend logic for the kiosk interface, including:
- UI interaction handlers
- Feature initialization
- Form submissions
- Camera operations
- Language switching
- Screen navigation

### 5. `apps/kiosk-app/index.html`
The main UI structure defining all screens and components shown to users. Each feature has its own screen section that is displayed or hidden as needed.

### 6. `apps/kiosk-app/services/firebase-service.js`
Centralized module for all Firebase operations, including:
- Saving complaints
- Logging emergency calls
- Fetching nearby places
- Managing kiosk configuration
- User authentication (if applicable)
- File uploads to storage

### 7. `apps/kiosk-app/config.json`
Contains kiosk-specific settings including:
- Kiosk identifier
- Physical location description
- GPS coordinates
- Available languages
- Emergency contact numbers
- Timeout settings

## How to Develop New Features

### Step 1: Understand the Architecture
The application follows an Electron architecture with:
- Main process (`main.js`) for system operations and IPC
- Renderer process (`index.html`, `renderer.js`) for UI
- Preload script (`preload.js`) to bridge the two securely
- Service modules for external integrations

### Step 2: Add UI Components
To add a new feature's UI:

1. Open `index.html` and add a new screen section:
```html
<section id="your-feature-id" class="screen">
  <h2>Your Feature Name</h2>
  <!-- Feature components -->
  <div class="form-group">
    <label for="feature-input">Input Label</label>
    <input type="text" id="feature-input">
  </div>
  <!-- Other components -->
  <div class="form-actions">
    <button type="button" id="feature-submit">Submit</button>
    <button type="button" class="back-button">Back</button>
  </div>
</section>
```

2. Add a menu card in the main menu section:
```html
<div class="feature-card" data-feature="your-feature-id">
  <img src="assets/icons/feature-icon.svg" alt="Feature Icon">
  <h3>Your Feature</h3>
  <p>Brief description</p>
</div>
```

### Step 3: Implement Frontend Logic
Add feature-specific code to `renderer.js`:

```javascript
// Initialize your feature
function initYourFeature() {
  const featureForm = document.getElementById('your-feature-form');
  const featureSubmit = document.getElementById('feature-submit');
  
  // Add event listeners
  featureSubmit?.addEventListener('click', handleFeatureSubmit);
  
  // Other initialization code
  console.log('Your feature initialized');
}

// Handle feature submission
async function handleFeatureSubmit() {
  try {
    // Collect form data
    const featureData = {
      input: document.getElementById('feature-input').value,
      timestamp: Date.now()
    };
    
    // Call IPC method exposed by preload.js
    const result = await window.kioskAPI.yourFeatureAction(featureData);
    
    // Handle response
    if (result.success) {
      showSuccess('Operation completed successfully');
    } else {
      throw new Error(result.error);
    }
  } catch (error) {
    showError(`Error: ${error.message}`);
  }
}

// Add to the initApp function
function initApp() {
  // Existing initializations
  initYourFeature(); // Add your feature initialization
}
```

### Step 4: Add Firebase Integration
In `services/firebase-service.js`, add methods for your feature:

```javascript
/**
 * Handle your feature's data operations
 * @param {Object} featureData - Data collected from the UI
 * @returns {Promise<Object>} - Operation result
 */
async function yourFeatureFunction(featureData) {
  try {
    // Add kiosk metadata
    const dataWithMeta = {
      ...featureData,
      kioskId: global.kioskId || 'unknown',
      status: 'new'
    };
    
    // Save to Firebase
    const featureRef = database.ref('your_feature_collection').push();
    await featureRef.set(dataWithMeta);
    
    // If there's file data to upload
    if (featureData.fileData) {
      const fileRef = storage.ref(`your_feature/${featureRef.key}/file.jpg`);
      await fileRef.putString(featureData.fileData, 'data_url');
      
      // Get download URL
      const downloadURL = await fileRef.getDownloadURL();
      await featureRef.update({ fileURL: downloadURL });
    }
    
    return { success: true, id: featureRef.key };
  } catch (error) {
    console.error('Error in your feature function:', error);
    return { success: false, error: error.message };
  }
}

// Add to module exports
module.exports = {
  // Existing exports
  yourFeatureFunction
};
```

### Step 5: Set Up IPC Communication
In `main.js`, add a handler for your feature's IPC messages:

```javascript
// Add IPC handler for your feature
ipcMain.handle('your-feature-action', async (event, featureData) => {
  try {
    const result = await firebaseService.yourFeatureFunction(featureData);
    return { success: true, ...result };
  } catch (error) {
    console.error('Error in your feature handler:', error);
    return { success: false, error: error.message };
  }
});
```

### Step 6: Expose API in Preload Script
In `preload.js`, expose your feature's API to the renderer:

```javascript
contextBridge.exposeInMainWorld('kioskAPI', {
  // Existing API methods
  
  // Your feature's method
  yourFeatureAction: (featureData) => 
    ipcRenderer.invoke('your-feature-action', featureData)
});
```

### Step 7: Add Styling
In `styles.css`, add styles for your feature:

```css
/* Your Feature Styles */
.your-feature-component {
  /* Component styling */
}

#your-feature-id .special-element {
  /* Element-specific styling */
}
```

## Best Practices for Development

### 1. Security First
- Never expose Node.js capabilities directly to the renderer
- Always use IPC for communication between processes
- Validate all user inputs before processing

### 2. Error Handling
- Implement try/catch blocks in all async functions
- Provide user-friendly error messages
- Log detailed errors to the console for debugging

### 3. Responsive Design
- Design for various screen sizes
- Use relative units (%, rem, vh/vw) instead of fixed pixels
- Test on actual kiosk hardware when possible

### 4. Performance
- Keep Firebase reads/writes efficient
- Use debouncing for frequent events (like typing)
- Optimize images and assets

### 5. Accessibility
- Include proper ARIA attributes
- Ensure keyboard navigation works
- Provide adequate color contrast

## Testing Your Feature

1. **Unit Testing**
   - Test individual functions and components
   - Verify correct data transformation

2. **Integration Testing**
   - Test interactions between components
   - Verify Firebase operations work correctly

3. **UI Testing**
   - Verify responsive design
   - Test with different screen resolutions
   - Check keyboard and mouse interactions

4. **Kiosk Mode Testing**
   - Test in fullscreen mode
   - Verify timeout and idle behavior
   - Check touch screen compatibility

## Deployment

### Building for Production

```bash
cd apps/kiosk-app
npm run build       # For current platform
npm run build:win   # For Windows
npm run build:linux # For Linux
```

The packaged applications will be in `apps/kiosk-app/dist/`.

### Updating Firebase Configuration

Before deploying to production:
1. Create a separate Firebase project for production
2. Update `firebase-config.js` with production credentials
3. Set proper Firebase security rules

## Troubleshooting Common Issues

1. **Firebase Connection Issues**
   - Verify API keys and configuration
   - Check network connectivity
   - Confirm Firebase services are enabled

2. **Electron Startup Problems**
   - Check for missing dependencies
   - Review main process logs
   - Verify correct file paths

3. **Camera/Hardware Access**
   - Ensure proper permissions
   - Install required system drivers
   - Check hardware connections

## Additional Resources

- Electron Documentation: [electronjs.org](https://www.electronjs.org/docs)
- Firebase Documentation: [firebase.google.com/docs](https://firebase.google.com/docs)

## Documentation

- [project-description[project-details.txt](https://github.com/user-attachments/files/22166573/project-details.txt)
](docs/setup.md)
