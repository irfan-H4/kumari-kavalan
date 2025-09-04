# Kumari Kavalan Project

A smart, accessible digital platform designed to serve as a bridge between the public and the police department in Tamil Nadu.

## Features

- Quick Complaint / Good Civilian Report
- Rapid Assist (Emergency Call)
- Live Translation
- Area Guidance

## Project Structure

- `apps/kiosk-app`: Electron application for the kiosk
- `apps/admin-dashboard`: Web application for the police admin panel
- `functions`: Firebase Cloud Functions (Python backend)

## Setup Instructions

1. Install Node.js and Python
2. Install Firebase Tools: `npm install -g firebase-tools`
3. Clone this repository
4. Install dependencies: `npm install`
5. Set up Firebase:
   - `firebase login`
   - Update Firebase config in `firebase-config.js`
6. Start kiosk app: `npm run start:kiosk`
7. Start admin dashboard: `npm run start:admin`

## Deployment

- Deploy Firebase Functions: `firebase deploy --only functions`
- Deploy Admin Dashboard: `firebase deploy --only hosting`
- Package Kiosk App: `cd apps/kiosk-app && npm run build`
