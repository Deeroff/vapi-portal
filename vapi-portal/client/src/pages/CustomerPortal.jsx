import React, { useState, useEffect } from 'react';
import Vapi from '@vapi-ai/web';
import { Mic, Square, Loader2 } from 'lucide-react';

const vapi = new Vapi(import.meta.env.VITE_VAPI_PUBLIC_KEY || 'demo-public-key');

const CustomerPortal = () => {
  const [isCallActive, setIsCallActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  useEffect(() => {
    vapi.on('call-start', () => {
      setIsConnecting(false);
      setIsCallActive(true);
    });

    vapi.on('call-end', () => {
      setIsCallActive(false);
      setIsConnecting(false);
    });

    return () => {
      // Cleanup listeners if needed, though vapi instance is global here
      vapi.stop(); 
    };
  }, []);

  const toggleCall = () => {
    if (isCallActive) {
      vapi.stop();
    } else {
      setIsConnecting(true);
      // Use a demo assistant ID or one from env
      const assistantId = import.meta.env.VITE_VAPI_ASSISTANT_ID || 'demo-assistant-id';
      vapi.start(assistantId);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 to-purple-900 flex flex-col items-center justify-center text-white p-4">
      <div className="max-w-md w-full bg-white/10 backdrop-blur-lg rounded-2xl p-8 text-center shadow-2xl border border-white/20">
        <h1 className="text-4xl font-bold mb-4">Customer Support</h1>
        <p className="text-lg text-indigo-200 mb-12">
          Experience our AI voice assistant. Click the microphone to start talking.
        </p>

        <div className="relative group">
          <div className={`absolute inset-0 bg-indigo-500 rounded-full blur-xl transition-all duration-500 ${isCallActive ? 'opacity-75 animate-pulse' : 'opacity-0'}`}></div>
          <button
            onClick={toggleCall}
            disabled={isConnecting}
            className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg transform hover:scale-105 ${
              isCallActive 
                ? 'bg-red-500 hover:bg-red-600' 
                : 'bg-indigo-500 hover:bg-indigo-600'
            } ${isConnecting ? 'cursor-wait opacity-80' : ''}`}
          >
            {isConnecting ? (
              <Loader2 className="animate-spin w-10 h-10" />
            ) : isCallActive ? (
              <Square className="w-8 h-8 fill-current" />
            ) : (
              <Mic className="w-10 h-10" />
            )}
          </button>
        </div>

        <p className="mt-8 text-sm font-medium text-indigo-300 uppercase tracking-wider">
          {isConnecting ? 'Connecting...' : isCallActive ? 'Listening...' : 'Tap to Speak'}
        </p>
        
        <div className="mt-12 pt-8 border-t border-white/10">
           <a href="/admin" className="text-xs text-indigo-400 hover:text-white transition-colors">
             Go to Admin Panel
           </a>
        </div>
      </div>
    </div>
  );
};

export default CustomerPortal;
