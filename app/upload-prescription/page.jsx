'use client';
import { useState } from 'react';

export default function CloudVaultUpload() {
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState('');

  const uploadFile = async () => {
    if (!file) {
      alert('Please select a file.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    const res = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });

    const data = await res.json();

    if (data.url) {
      setUrl(data.url);
    } else {
      alert('Upload failed');
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-4"
      style={{ backgroundImage: "url('/im.jpg')" }} // Add your Cloudinary URL here if needed
    >
      <div className="bg-white bg-opacity-90 backdrop-blur-md p-8 rounded-2xl shadow-lg w-full max-w-xl">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">MediLink Secure Vault</h1>

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          className="w-full mb-4 border border-gray-300 rounded-lg p-2"
        />

        <button
          onClick={uploadFile}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-full hover:bg-white hover:text-blue-600 hover:border hover:border-blue-600 transition"
        >
          Upload
        </button>

        {url && (
          <div className="mt-6 text-center">
            <p className="text-green-600 font-semibold">✅ Uploaded Successfully!</p>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 underline block mt-2"
            >
              View File
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
