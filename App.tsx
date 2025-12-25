
import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { ProcessingOverlay } from './components/ProcessingOverlay';
import { generateReunionImage } from './services/geminiService';
import { ImageState } from './types';

const App: React.FC = () => {
  const [childImage, setChildImage] = useState<ImageState>({ file: null, preview: null, base64: null });
  const [adultImage, setAdultImage] = useState<ImageState>({ file: null, preview: null, base64: null });
  const [isGenerating, setIsGenerating] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!childImage.base64 || !adultImage.base64) {
      setError("Please upload both childhood and adult photos.");
      return;
    }

    setIsGenerating(true);
    setError(null);
    setResultImage(null);

    try {
      const result = await generateReunionImage(childImage.base64, adultImage.base64);
      setResultImage(result);
    } catch (err: any) {
      setError(err.message || "Failed to generate image.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReset = () => {
    setChildImage({ file: null, preview: null, base64: null });
    setAdultImage({ file: null, preview: null, base64: null });
    setResultImage(null);
    setError(null);
  };

  const downloadImage = useCallback(() => {
    if (!resultImage) return;
    const link = document.createElement('a');
    link.href = resultImage;
    link.download = 'reunify-memory.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [resultImage]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-12 px-4">
      {isGenerating && <ProcessingOverlay />}

      {/* Header */}
      <header className="text-center mb-12 max-w-2xl">
        <h1 className="text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
          Reunify<span className="text-indigo-600">.</span>
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          Upload a childhood memory and a current photo to see your two selves together 
          in a single, heartwarming portrait.
        </p>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-5xl">
        {!resultImage ? (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <ImageUploader 
                id="child-upload"
                label="Your Past"
                description="Upload an old photo as a child"
                preview={childImage.preview}
                onImageSelect={(file, base64) => setChildImage({ file, preview: base64, base64 })}
              />
              <ImageUploader 
                id="adult-upload"
                label="Your Present"
                description="Upload a recent photo as an adult"
                preview={adultImage.preview}
                onImageSelect={(file, base64) => setAdultImage({ file, preview: base64, base64 })}
              />
            </div>

            {error && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-center">
                {error}
              </div>
            )}

            <div className="flex justify-center mt-12">
              <button
                onClick={handleGenerate}
                disabled={!childImage.base64 || !adultImage.base64}
                className={`px-12 py-4 rounded-full font-bold text-lg shadow-xl transition-all ${
                  childImage.base64 && adultImage.base64
                    ? "bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-105 active:scale-95"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                }`}
              >
                Generate Reunion
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="bg-white p-4 rounded-3xl shadow-2xl overflow-hidden mb-8 border border-slate-100 max-w-xl w-full">
              <img src={resultImage} alt="Reunify Result" className="w-full h-auto rounded-2xl" />
            </div>
            
            <div className="flex flex-wrap gap-4 justify-center mb-12">
              <button
                onClick={downloadImage}
                className="px-8 py-3 bg-indigo-600 text-white rounded-full font-semibold shadow-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                Download Photo
              </button>
              <button
                onClick={handleReset}
                className="px-8 py-3 bg-white text-slate-700 border border-slate-200 rounded-full font-semibold shadow-sm hover:bg-slate-50 transition-colors"
              >
                Start Over
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer Details */}
      <footer className="mt-16 text-center text-slate-400 text-sm max-w-md">
        <p>
          Reunify uses advanced nano banana models to merge memories. 
          For best results, use photos with clear faces and good lighting.
        </p>
      </footer>
    </div>
  );
};

export default App;
