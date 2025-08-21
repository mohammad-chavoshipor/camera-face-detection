import React, { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function CameraRecorder() {
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [recordedChunks, setRecordedChunks] = useState([]);
  const [recording, setRecording] = useState(false);
  const [videoURL, setVideoURL] = useState(null);

  const startRecording = async () => {
    try {
      const userStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      setStream(userStream);

      if (videoRef.current) {
        videoRef.current.srcObject = userStream;
        videoRef.current.play();
      }

      const mediaRecorder = new MediaRecorder(userStream, {
        mimeType: "video/webm",
      });
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          setRecordedChunks((prev) => [...prev, event.data]);
        }
      };

      mediaRecorder.start();
      setRecording(true);
    } catch (err) {
      console.error("Error accessing camera:", err);
      alert("Camera access denied or not available.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      stream.getTracks().forEach((track) => track.stop());
      setRecording(false);

      const blob = new Blob(recordedChunks, { type: "video/webm" });
      const url = URL.createObjectURL(blob);
      setVideoURL(url);
    }
  };

  const sendVideo = () => {
    if (!recordedChunks.length) return;

    const blob = new Blob(recordedChunks, { type: "video/webm" });
    const file = new File([blob], "recording.webm");

    // Example: upload to backend
    const formData = new FormData();
    formData.append("video", file);

    fetch("/upload", {
      method: "POST",
      body: formData,
    })
      .then(() => alert("Video sent successfully!"))
      .catch(() => alert("Failed to send video."));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-6">
      <Card className="w-full max-w-lg shadow-2xl rounded-2xl">
        <CardContent className="flex flex-col items-center space-y-4 p-6">
          <video
            ref={videoRef}
            className="w-full rounded-xl bg-black"
            autoPlay
            muted
          />

          <div className="flex gap-4 mt-4">
            <Button
              onClick={startRecording}
              disabled={recording}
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
              onClick={sendVideo}
              disabled={!videoURL}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              Send
            </Button>
          </div>

          {videoURL && (
            <div className="mt-4 w-full">
              <p className="text-sm text-gray-400">Preview:</p>
              <video
                src={videoURL}
                controls
                className="w-full rounded-xl mt-2"
              />
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
