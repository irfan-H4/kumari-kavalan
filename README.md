# Kumari Kavalan

Kumari Kavalan is a touchscreen public-safety kiosk for residents and visitors in Kanyakumari District. The kiosk is built with Electron and provides multilingual access to police-facing reports, SOS assistance, officer contact, and local visitor information.

> **Repository scope:** This repository contains the Electron kiosk client and its Firebase configuration. The linked project article describes a larger system, including officer and administration experiences; those companion applications and a dedicated calling backend are not included in this checkout.

## Project story

The project background and broader system goals are described in [Kumari Kavalan: Building a Next-Generation Public Safety Kiosk System](https://medium.com/@irfanmohd03/kumari-kavalan-building-a-next-generation-public-safety-kiosk-system-d696c63ae1e4).

## What the kiosk includes

- **Six-language interface:** English, Tamil, Hindi, Malayalam, Kannada, and Telugu.
- **Public-service forms:** submit missing/lost-item reports, found-item reports, and one-time talk requests. Submissions are written to Firebase Realtime Database.
- **SOS flow:** create an SOS record in Firebase and wait for an officer-side client to accept it.
- **Officer video calls:** after an eligible request is accepted, the kiosk uses the Agora Web SDK for a live audio/video call.
- **Local visitor information:** browse Kanyakumari-area tourist locations and open map links.
- **Kiosk experience:** fullscreen Electron window, touchscreen-oriented navigation, and a screensaver/intro flow.
- **Optional speech and device integrations:** speech input and connected-device calling code are present; provider credentials, operating-system setup, and external services may be required.

The repository also contains a separate `kk assistant` directory with an assistant UI and supporting material. Treat it as a separate component; it is not the same as a complete officer/admin application.

## How it fits together

```text
Touchscreen user
      |
      v
Electron kiosk (public/index.html + script.js)
      |                         |
      | preload / IPC           +--> Agora Web SDK (accepted officer calls)
      v                         +--> Optional speech/device services
Firebase Realtime Database
  - complaints
  - onetimetalk
  - goodcivilian
  - sos_alerts
```

The Electron main process loads configuration from `apps/kiosk-app/.env` and exposes selected functions to the renderer through `preload.js`. Firebase stores reports and SOS records and is also used by the kiosk to observe whether an officer has accepted a request. The officer-side application that performs that acceptance is outside this repository.

## Repository layout

```text
.
├── apps/
│   ├── kiosk-app/
│   │   ├── main-production.js       # Electron production entry point
│   │   ├── main.js                  # Alternate Electron entry point
│   │   ├── preload.js               # Narrow renderer/main-process bridge
│   │   ├── config.js                # Environment-based service configuration
│   │   ├── public/                  # Kiosk UI, translations, styles, and client logic
│   │   ├── src/                     # Renderer and translation helpers
│   │   └── kk assistant/            # Separate assistant UI and assets
│   └── admin-dashboard/
│       └── public/data-cleanup.js   # Dashboard helper; not a complete dashboard
├── database.rules.json              # Firebase Realtime Database rules
├── firebase.json                    # Firebase Hosting/database configuration
├── reports/                          # Project and deployment notes
└── Security-Files-Documentations/   # Security and implementation documentation
```

Some older documents under `reports/` refer to a kiosk backend or dashboard that is not present in the current repository. Check the source tree and package scripts before following historical setup instructions.

## Requirements

- Node.js and npm compatible with the Electron version declared in `apps/kiosk-app/package.json`.
- Windows is the configured packaging target; the kiosk is intended for a touchscreen installation.
- A Firebase project with Realtime Database enabled. Enable Storage too if the deployment uses file-upload features.
- Agora configuration and a reachable officer-side participant for live calls.

## Run the kiosk locally

From the repository root:

```bash
cd apps/kiosk-app
npm ci
```

Create a local environment file from the template:

```bash
# macOS / Linux
cp .env.example .env

# PowerShell
Copy-Item .env.example .env
```

Edit `.env` and set at least the Firebase values required by `config.js`:

```dotenv
FIREBASE_API_KEY=...
FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
FIREBASE_DATABASE_URL=https://your-project-default-rtdb.region.firebasedatabase.app
FIREBASE_PROJECT_ID=your-project-id
```

The template also documents kiosk identity/location and optional monitoring, AI, and speech-to-text settings. Configure only integrations you have provisioned. Do not put real credentials in source files or commit a populated `.env`.

Start the Electron kiosk:

```bash
npm start
```

`npm run dev` currently invokes the same Electron start command. The package uses `main-production.js` as its entry point, so local startup opens the production-style fullscreen kiosk window.

## Package the application

Run these from `apps/kiosk-app`:

```bash
npm run pack       # package an unpacked directory
npm run dist       # Windows x64 build
npm run build-exe  # Windows x64 portable build
```

The package configuration sets a custom build output directory (`I:/final-build`). Update `apps/kiosk-app/package.json` if that path is not available on your build machine.

## Firebase and production deployment notes

- `firebase.json` points Realtime Database rules at `database.rules.json` and Hosting at `apps/admin-dashboard/public`. The current checkout does not include a dashboard `index.html`, so a complete Hosting site must be supplied before deploying that target.
- **Do not deploy the checked-in `database.rules.json` as production rules.** It currently grants public reads and writes to several database paths. Replace it with rules appropriate to your deployment and verify access controls before connecting real user data.
- The current video-call flow joins Agora with a null token. Configure provider-approved token/authentication handling before exposing calls in production.
- The optional outbound-call code depends on a connected Android/ADB device or an external calling backend. A standalone backend implementation is not included here; the historical MSG91 setup notes are not a substitute for one.
- Kiosk installation requires operational support: provisioned services, network access, camera/microphone permissions for calls, and a managed device configured for public use.

## Further documentation

- [Kiosk assistant notes](apps/kiosk-app/kk%20assistant/README.md)
- [Kanyakumari data guide](apps/kiosk-app/kk%20assistant/KANYAKUMARI_DATA_GUIDE.md)
- [Project analysis](Security-Files-Documentations/PROJECT_ANALYSIS.md)
- [Firebase database rules](database.rules.json)

## Contributing

Keep changes aligned with the actual kiosk implementation and update this README when setup steps, service requirements, or repository scope change. Do not include production credentials, citizen data, or other sensitive information in issues, commits, or pull requests.
