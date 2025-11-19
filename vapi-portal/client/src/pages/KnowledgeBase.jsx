import React, { useState } from 'react';
import { uploadKnowledgeBase } from '../services/api';
import { Upload, FileText, CheckCircle } from 'lucide-react';

const KnowledgeBase = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;
    
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await uploadKnowledgeBase(formData);
      setUploadedFiles([...uploadedFiles, { name: res.data.filename, date: new Date().toLocaleDateString() }]);
      setFile(null);
      // Reset file input
      document.getElementById('file-upload').value = '';
    } catch (error) {
      console.error(error);
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Knowledge Base</h1>
      
      <div className="bg-white p-8 rounded-lg shadow-md mb-8">
        <h2 className="text-xl font-semibold mb-4">Upload Documents</h2>
        <div className="flex items-center space-x-4">
          <input 
            id="file-upload"
            type="file" 
            onChange={handleFileChange}
            className="block w-full text-sm text-slate-500
              file:mr-4 file:py-2 file:px-4
              file:rounded-full file:border-0
              file:text-sm file:font-semibold
              file:bg-blue-50 file:text-blue-700
              hover:file:bg-blue-100
            "
          />
          <button 
            onClick={handleUpload}
            disabled={!file || uploading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {uploading ? 'Uploading...' : 'Upload'}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Uploaded Files</h3>
        </div>
        <ul className="divide-y divide-gray-200">
          {uploadedFiles.map((f, i) => (
            <li key={i} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50">
              <div className="flex items-center">
                <FileText className="text-gray-400 mr-3" size={20} />
                <span className="text-sm font-medium text-gray-900">{f.name}</span>
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <span className="mr-4">{f.date}</span>
                <CheckCircle className="text-green-500" size={16} />
              </div>
            </li>
          ))}
          {uploadedFiles.length === 0 && (
            <li className="px-6 py-8 text-center text-gray-500">No files uploaded yet.</li>
          )}
        </ul>
      </div>
    </div>
  );
};

export default KnowledgeBase;
