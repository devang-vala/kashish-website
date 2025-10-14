# Splash Screen Setup Guide

## Overview
The splash screen now waits for user interaction before proceeding to the main website. Users are prompted to choose whether they want to continue with or without sound.

## Features
- ✅ Video background (muted autoplay)
- ✅ Lottie loading animation (circle.json)
- ✅ User prompt after loading completes
- ✅ Two options: "With Sound" or "Without Sound"
- ✅ Sound preference is passed to the main website's music player

## Required Files

### 1. Video Background
Add a video file to `/public/splash-video.mp4` (or `.webm`)
- Should be optimized for web (compressed, reasonable file size)
- Recommended dimensions: 1920x1080 or similar
- Format: MP4 (H.264) or WebM

### 2. Lottie Animation
Add the loading animation to `/public/circle.json`
- This should be a Lottie JSON animation file
- You can create one at: https://lottiefiles.com/
- Or use a loading circle animation from LottieFiles library

## How It Works

1. **Loading Phase**
   - Video plays in background (muted)
   - Lottie animation shows loading progress
   - Progress bar fills from 0% to 100%

2. **Prompt Phase** (After loading completes)
   - Two buttons appear:
     - "With Sound" - Purple gradient button with speaker icon
     - "Without Sound" - Glass-morphism button with muted icon
   
3. **User Choice**
   - If "With Sound" is clicked:
     - `onSoundToggle(true)` is called
     - MusicPlayer on main website will auto-play
   - If "Without Sound" is clicked:
     - `onSoundToggle(false)` is called
     - MusicPlayer remains paused

4. **Transition**
   - Splash screen fades out
   - Main website content fades in

## Styling
- Responsive design (works on mobile and desktop)
- Gradient overlays for better text readability
- Animated particles for visual interest
- Smooth transitions and hover effects

## Browser Compatibility
- All modern browsers supported
- Video fallback for unsupported formats
- Lottie fallback to progress bar if animation fails to load

## Testing Checklist
- [ ] Add splash-video.mp4 to /public folder
- [ ] Add circle.json to /public folder
- [ ] Test "With Sound" button enables music
- [ ] Test "Without Sound" button keeps music muted
- [ ] Test on mobile devices
- [ ] Verify video plays on all browsers
- [ ] Check loading animation displays correctly
