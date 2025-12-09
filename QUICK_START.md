# Quick Start Guide - Enhanced Chat Application

## 🎨 New Features Overview

### Header Buttons (Top Right)
| Icon | Function | Shortcut |
|------|----------|----------|
| 🌙 Moon | Toggle Dark Mode | Click to switch theme |
| 🎤 Microphone | Global Speech Recognition | Enable/disable voice input |
| 🗑️ Trash | Clear Chat | Clear all messages |

### Message Form Buttons
| Icon | Function | Usage |
|------|----------|-------|
| 🔊 Speaker | Read Text (TTS) | Click to hear your message |
| 🎤 Microphone | Voice Input (STT) | Speak your message |
| ✈️ Send | Send Message | Submit message |

### Message Actions
- **Received Messages**: Click speaker icon to read aloud
- **Your Messages**: Click speaker icon to preview

## 🎯 Usage Examples

### Example 1: Voice Chat
1. Click 🎤 microphone button in the form
2. Say "Hello everyone"
3. Text appears in input field: "Hello everyone"
4. Click ✈️ Send

### Example 2: Read Incoming Message
1. Friend sends: "Hi there!"
2. A 🔊 speaker icon appears on their message
3. Click the speaker icon
4. Message reads aloud: "Hi there!"

### Example 3: Switch to Light Mode
1. Click 🌙 moon icon in header
2. Interface switches to light mode
3. Click 🌙 sun icon to return to dark mode
4. Your preference is saved automatically

### Example 4: Preview Before Sending
1. Type: "Hello, how are you?"
2. Click 🔊 speaker button
3. Hear your message read aloud
4. Make corrections if needed
5. Click ✈️ Send

## 🔧 Technical Details

### Supported Browsers
- **Chrome/Chromium**: Full support ✅
- **Firefox**: Full support ✅
- **Edge**: Full support ✅
- **Safari**: Full support (except some speech recognition features) ⚠️

### localStorage
The app automatically saves your theme preference:
- Dark mode: `chatAppTheme = "dark"`
- Light mode: `chatAppTheme = "light"`

### Keyboard Shortcuts
- `Enter` key: Send message (when input field is focused)
- `Tab`: Navigate between buttons

## 🐛 Troubleshooting

**Voice Input Not Working?**
- Check if browser has microphone access enabled
- Try Chrome or Edge for best support
- Ensure microphone is connected and working
- Check browser permissions in settings

**Text-to-Speech Not Working?**
- Supported in all modern browsers
- Check system volume is not muted
- Try different voice language if needed

**Theme Not Persisting?**
- Check if localStorage is enabled
- Clear browser cache and reload
- Check private/incognito mode restrictions

## 📱 Responsive Design

The app works perfectly on:
- Desktop (1920px and above)
- Tablet (768px to 1024px)
- Mobile (320px to 767px)

All buttons and controls scale appropriately for touch devices.

## 🎨 Color Schemes

### Dark Mode (Default)
- Background: Deep blue-gray (#0f172a)
- Accent: Bright blue (#3b82f6)
- Text: Light (#f8fafc)

### Light Mode
- Background: Off-white (#f8fafc)
- Accent: Sky blue (#0ea5e9)
- Text: Dark (#1e293b)

## 💡 Tips & Tricks

1. **Batch Messages**: Type multiple messages and use voice input to toggle quickly
2. **Theme Switching**: Great for reducing eye strain - switch to light mode during day
3. **Message Proofreading**: Always read your message before sending using TTS
4. **Accessibility**: Use voice input if you have mobility limitations

## 🔐 Privacy & Security

- All speech recognition happens locally in your browser
- Theme preference stored only in your browser (localStorage)
- No data sent to external servers for voice processing (uses Web Speech API)
- Chat messages go only to your connected server

## ⚡ Performance Notes

- Voice input is instantaneous (local processing)
- Text-to-speech uses system speech engine (offline capable)
- Theme switching is instant with CSS variables
- All features work without additional dependencies

---

**Need Help?** Check the browser console (F12 > Console) for error messages that might help troubleshoot issues.
