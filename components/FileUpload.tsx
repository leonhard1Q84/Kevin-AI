
import React, { useState, useRef, ChangeEvent } from 'react';
import { DocumentData } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface FileUploadProps {
  id: string;
  label: string;
  onFileChange: (fileData: DocumentData | null) => void;
  initialPreview?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ id, label, onFileChange, initialPreview }) => {
  const [preview, setPreview] = useState<string | null>(initialPreview || null);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { translations } = useLanguage();

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const previewUrl = reader.result as string;
        setPreview(previewUrl);
        setFileName(file.name);
        onFileChange({ file, preview: previewUrl });
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleRemove = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setPreview(null);
    setFileName(null);
    onFileChange(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  }

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
      <div 
        className="mt-1 flex justify-center items-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-md cursor-pointer hover:border-blue-500 transition-colors"
        onClick={triggerFileSelect}
      >
        <input
          id={id}
          ref={fileInputRef}
          name={id}
          type="file"
          accept="image/*"
          capture="environment"
          className="sr-only"
          onChange={handleFileChange}
        />
        {preview ? (
          <div className="relative w-full h-40">
            <img src={preview} alt="Preview" className="w-full h-full object-contain rounded-md" />
            <button onClick={handleRemove} className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 leading-none hover:bg-red-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
            </button>
          </div>
        ) : (
          <div className="space-y-1 text-center">
            <svg className="mx-auto h-12 w-12 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
              <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p className="text-sm text-slate-600">{translations.uploadInstruction}</p>
            <p className="text-xs text-slate-500">PNG, JPG up to 20MB</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FileUpload;
