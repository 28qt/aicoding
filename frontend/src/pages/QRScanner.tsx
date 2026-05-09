import { useRef, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, AlertCircle } from "lucide-react";
import jsQR from "jsqr";

export default function QRScanner() {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string>("");
  const [scanned, setScanned] = useState<string>("");

  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        setError(
          "Tidak dapat mengakses kamera. Pastikan Anda memberikan izin.",
        );
        console.error(err);
      }
    };

    startCamera();

    return () => {
      if (videoRef.current?.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach((track) => track.stop());
      }
    };
  }, []);

  useEffect(() => {
    const scanQR = () => {
      if (videoRef.current && canvasRef.current) {
        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");
        const video = videoRef.current;

        if (context && video.readyState === video.HAVE_ENOUGH_DATA) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          context.drawImage(video, 0, 0);

          const imageData = context.getImageData(
            0,
            0,
            canvas.width,
            canvas.height,
          );
          const code = jsQR(imageData.data, imageData.width, imageData.height);

          if (code) {
            const tableId = code.data;
            if (tableId.match(/^T\d+$|^TABLE-\d+$/i)) {
              setScanned(tableId);
              setTimeout(() => {
                navigate(`/menu/${tableId}`);
              }, 500);
              return;
            }
          }
        }
      }

      requestAnimationFrame(scanQR);
    };

    const frameId = requestAnimationFrame(scanQR);
    return () => cancelAnimationFrame(frameId);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-black relative">
      {/* Video */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="w-full h-full object-cover"
      />
      <canvas ref={canvasRef} className="hidden" />

      {/* Overlay UI */}
      <div className="absolute inset-0 flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-b from-black/80 to-transparent p-4 flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="bg-white/20 hover:bg-white/30 text-white p-2 rounded-lg transition"
          >
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-white font-bold text-lg">Scan QR Code Meja</h1>
          <div className="w-10" /> {/* Spacer */}
        </div>

        {/* Scanner Frame */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="relative w-80 h-80 max-w-full">
            <div className="absolute inset-0 border-4 border-green-400 rounded-2xl shadow-lg shadow-green-400/50" />
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 text-white text-center">
              <p className="text-sm font-semibold">Arahkan kamera ke QR Code</p>
            </div>

            {/* Corner marks */}
            <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-green-400" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-green-400" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-green-400" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-green-400" />

            {/* Scanning animation */}
            <div className="absolute inset-0 animate-pulse">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-b from-green-400 to-transparent animate-pulse" />
            </div>
          </div>
        </div>

        {/* Status */}
        <div className="bg-gradient-to-t from-black/80 to-transparent p-4">
          {error && (
            <div className="bg-red-500/20 border border-red-500 rounded-lg p-4 flex gap-3 text-white mb-4">
              <AlertCircle size={20} className="flex-shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          {scanned && (
            <div className="bg-green-500/20 border border-green-500 rounded-lg p-4 flex gap-3 text-white animate-fadeIn">
              <div className="text-lg">✓</div>
              <div>
                <p className="font-semibold">QR Code Terdeteksi!</p>
                <p className="text-sm text-green-200">Meja: {scanned}</p>
              </div>
            </div>
          )}

          {!scanned && !error && (
            <p className="text-white/60 text-center text-sm">
              Tunggu sebentar...
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
