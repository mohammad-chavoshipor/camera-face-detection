# Camera Face Detection & Recording

A React-based web application for real-time camera recording with face detection capabilities using face-api.js.

## Features

- 📹 **Real-time Camera Recording** - Capture video from your device camera
- 🎯 **Face Detection** - Built-in face detection using face-api.js
- 🎥 **Video Preview** - Preview recorded videos before sending
- 📤 **Video Upload** - Send recorded videos to backend servers
- 🎨 **Modern UI** - Clean, responsive interface built with shadcn/ui components
- ⚡ **Fast Development** - Built with Vite for rapid development experience

## Tech Stack

- **Frontend**: React 18 + Vite 4
- **UI Components**: shadcn/ui + Tailwind CSS
- **Face Detection**: face-api.js
- **Camera Access**: MediaDevices API
- **Video Recording**: MediaRecorder API
- **Styling**: Tailwind CSS v4

## Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager
- Modern web browser with camera access

## Installation

1. Clone the repository:
```bash
git clone git@github.com:mohammad-chavoshipor/camera-face-detection.git
cd camera-face-detection
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

1. **Start Recording**: Click the "Record" button to begin capturing video from your camera
2. **Stop Recording**: Click the "Stop" button to end the recording session
3. **Preview**: Review your recorded video in the preview section
4. **Send Video**: Click "Send" to upload the video to your backend server

## API Integration

The application is configured to send videos to `/upload` endpoint. You can modify the `sendVideo` function in `src/CameraRecorder.jsx` to integrate with your specific backend API.

```javascript
const sendVideo = () => {
  if (!recordedChunks.length) return;

  const blob = new Blob(recordedChunks, { type: "video/webm" });
  const file = new File([blob], "recording.webm");

  const formData = new FormData();
  formData.append("video", file);

  // Customize this URL for your backend
  fetch("/upload", {
    method: "POST",
    body: formData,
  })
    .then(() => alert("Video sent successfully!"))
    .catch(() => alert("Failed to send video."));
};
```

## Project Structure

```
camera-recorder/
├── src/
│   ├── components/
│   │   └── ui/           # shadcn/ui components
│   │       ├── button.jsx
│   │       └── card.jsx
│   ├── App.jsx           # Main application component
│   ├── CameraRecorder.jsx # Camera recording component
│   ├── BiometricRecorder.jsx # Biometric recording component
│   └── index.css         # Global styles
├── public/               # Static assets
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind CSS configuration
└── README.md            # This file
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

If you encounter any issues or have questions, please open an issue on GitHub.

## Acknowledgments

- [face-api.js](https://github.com/justadudewhohacks/face-api.js) for face detection capabilities
- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- [Vite](https://vitejs.dev/) for fast development experience
