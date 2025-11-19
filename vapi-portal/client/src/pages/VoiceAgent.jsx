import React, { useState } from 'react';
import { createAgent } from '../services/api';
import { Save } from 'lucide-react';

const VoiceAgent = () => {
  const [config, setConfig] = useState({
    name: 'My Assistant',
    systemPrompt: 'You are a helpful assistant.',
    voice: 'jennifer',
    firstMessage: 'Hello, how can I help you today?'
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setConfig(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await createAgent(config);
      alert('Agent configuration saved!');
    } catch (error) {
      console.error(error);
      alert('Failed to save configuration');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold mb-8">Voice Agent Configuration</h1>
      
      <div className="bg-white p-8 rounded-lg shadow-md space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Assistant Name</label>
          <input
            type="text"
            name="name"
            value={config.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">System Prompt</label>
          <textarea
            name="systemPrompt"
            rows="4"
            value={config.systemPrompt}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">Instructions for how the AI should behave.</p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Voice ID</label>
            <select
              name="voice"
              value={config.voice}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="jennifer">Jennifer (PlayHT)</option>
              <option value="andrew">Andrew (PlayHT)</option>
              <option value="default">Default</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">First Message</label>
            <input
              type="text"
              name="firstMessage"
              value={config.firstMessage}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg flex items-center hover:bg-blue-700 disabled:opacity-50"
          >
            <Save size={20} className="mr-2" />
            {saving ? 'Saving...' : 'Save Configuration'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default VoiceAgent;
