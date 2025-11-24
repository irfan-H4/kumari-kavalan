# Re-encode Videos for Electron Compatibility

## Problem
The current video files use codecs that are not supported by Electron's Chromium engine, causing error:
```
DEMUXER_ERROR_COULD_NOT_OPEN: FFmpegDemuxer: open context failed
Error code: 4 (MEDIA_ERR_SRC_NOT_SUPPORTED)
```

## Solution
Re-encode all MP4 videos with H.264 (baseline profile) codec which is universally supported by Electron/Chromium.

## Requirements
Install ffmpeg: https://ffmpeg.org/download.html

## Re-encoding Commands

Run these commands in PowerShell from the `kk assistant/assets` directory:

```powershell
# Navigate to assets folder
cd "X:\kumari-kavalan\kk assistant\assets"

# Create backup folder
mkdir backup
Copy-Item *.mp4 backup\

# Re-encode all videos with Electron-compatible codec
ffmpeg -i "backup\start.mp4" -c:v libx264 -profile:v baseline -level 3.0 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "start.mp4"
ffmpeg -i "backup\hi.mp4" -c:v libx264 -profile:v baseline -level 3.0 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "hi.mp4"
ffmpeg -i "backup\emergency.mp4" -c:v libx264 -profile:v baseline -level 3.0 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "emergency.mp4"
ffmpeg -i "backup\navigation.mp4" -c:v libx264 -profile:v baseline -level 3.0 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "navigation.mp4"
ffmpeg -i "backup\thanks.mp4" -c:v libx264 -profile:v baseline -level 3.0 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "thanks.mp4"
ffmpeg -i "backup\machine.mp4" -c:v libx264 -profile:v baseline -level 3.0 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "machine.mp4"
ffmpeg -i "backup\mobile.mp4" -c:v libx264 -profile:v baseline -level 3.0 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart "mobile.mp4"
```

## Codec Parameters Explained
- `-c:v libx264`: Use H.264 video codec
- `-profile:v baseline`: Use baseline profile (most compatible)
- `-level 3.0`: Compatibility level
- `-pix_fmt yuv420p`: Pixel format (required for compatibility)
- `-c:a aac`: Use AAC audio codec
- `-b:a 128k`: Audio bitrate
- `-movflags +faststart`: Optimize for streaming/web playback

## Verification
After re-encoding, the videos should:
1. Play correctly in Electron
2. Start quickly (due to faststart flag)
3. Work across all browsers and platforms

## Alternative: Online Converter
If you don't want to install ffmpeg, use an online converter:
1. https://cloudconvert.com/mp4-to-mp4
2. Select H.264 codec, baseline profile
3. Download and replace the original files
