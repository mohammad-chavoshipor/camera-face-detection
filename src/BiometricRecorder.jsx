import { useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";
import * as faceapi from "face-api.js";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function BiometricRecorder() {
  const webcamRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const [recording, setRecording] = useState(false);
  const [videoURL, setVideoURL] = useState(null);
  const [recordedChunks, setRecordedChunks] = useState([]);
  const [faceDetected, setFaceDetected] = useState(false);
  const [faceAligned, setFaceAligned] = useState(false);

  // Load models once
  useEffect(() => {
    const loadModels = async () => {
      await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
    };
    loadModels();
  }, []);

  // Detect face every 300ms
  useEffect(() => {
    const interval = setInterval(async () => {
      if (webcamRef.current && webcamRef.current.video.readyState === 4) {
        const detection = await faceapi.detectSingleFace(
          webcamRef.current.video,
          new faceapi.TinyFaceDetectorOptions()
        );
        if (detection) {
          setFaceDetected(true);
          // Check if face is roughly centered
          const box = detection.box;
          const centerX = box.x + box.width / 2;
          const centerY = box.y + box.height / 2;
          const vw = webcamRef.current.video.videoWidth;
          const vh = webcamRef.current.video.videoHeight;
          const aligned =
            Math.abs(centerX - vw / 2) < vw * 0.15 &&
            Math.abs(centerY - vh / 2) < vh * 0.15;
          setFaceAligned(aligned);
        } else {
          setFaceDetected(false);
          setFaceAligned(false);
        }
      }
    }, 300);
    return () => clearInterval(interval);
  }, []);

  const startRecording = async () => {
    const stream = webcamRef.current.stream;
    const mediaRecorder = new MediaRecorder(stream, { mimeType: "video/webm" });
    mediaRecorderRef.current = mediaRecorder;
    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        setRecordedChunks((prev) => [...prev, event.data]);
      }
    };
    mediaRecorder.start();
    setRecording(true);
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setRecording(false);
      const blob = new Blob(recordedChunks, { type: "video/webm" });
      const url = URL.createObjectURL(blob);
      setVideoURL(url);
    }
  };

  const downloadVideo = () => {
    if (!videoURL) return;
    const link = document.createElement("a");
    link.href = videoURL;
    link.download = "biometric_recording.webm";
    link.click();
  };

  return (
    <div className="min-h-screen flex items-center w-full justify-center bg-red-900 p-6">
      <Card className="w-full max-w-lg shadow-2xl rounded-2xl">
        <CardContent className="flex flex-col items-center justify-center w-full space-y-4 p-6">
          <Webcam
            ref={webcamRef}
            audio
            className="w-full rounded-xl bg-black"
          />

          {/* Face detection messages */}
          <p
            className={`text-sm ${
              faceDetected
                ? faceAligned
                  ? "text-green-400"
                  : "text-yellow-400"
                : "text-red-400"
            }`}
          >
            {!faceDetected && "No face detected. Please position your face."}
            {faceDetected && !faceAligned && "Face detected, align in the center."}
            {faceDetected && faceAligned && "Perfect! You can start recording."}
          </p>

          <div className="flex gap-4 mt-4">
            <Button
              onClick={startRecording}
              disabled={recording || !faceAligned}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              Record
            </Button>
            <Button
              onClick={stopRecording}
              disabled={!recording}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Stop
            </Button>
            <Button
              onClick={downloadVideo}
              disabled={!videoURL}
              className="bg-yellow-600 hover:bg-yellow-700 text-white"
            >
              Download
            </Button>
          </div>

          {videoURL && (
            <video
              src={videoURL}
              controls
              className="w-full rounded-xl mt-4"
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
