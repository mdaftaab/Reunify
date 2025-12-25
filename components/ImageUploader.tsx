
import React from 'react';

interface ImageUploaderProps {
  label: string;
  description: string;
  onImageSelect: (file: File | null, base64: string | null) => void;
  preview: string | null;
  id: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ label, description, onImageSelect, preview, id }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelect(file, reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col items-center p-6 border-2 border-dashed border-slate-300 rounded-2xl bg-white hover:border-indigo-400 transition-colors cursor-pointer relative">
      <label htmlFor={id} className="w-full h-full flex flex-col items-center justify-center cursor-pointer">
        {preview ? (
          <div className="relative w-full aspect-square max-h-64 overflow-hidden rounded-lg">
            <img src={preview} alt="Preview" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center transition-opacity text-white font-medium">
              Change Image
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center py-10">
            <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <span className="text-lg font-semibold text-slate-700">{label}</span>
            <p className="text-sm text-slate-500 mt-1 text-center">{description}</p>
          </div>
        )}
        <input 
          id={id}
          type="file" 
          className="hidden" 
          accept="image/*" 
          onChange={handleFileChange} 
        />
      </label>
    </div>
  );
};
