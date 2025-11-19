import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import PhoneNumbers from './pages/PhoneNumbers';
import KnowledgeBase from './pages/KnowledgeBase';
import VoiceAgent from './pages/VoiceAgent';
import CustomerPortal from './pages/CustomerPortal';

// Layouts
const AdminLayout = ({ children }) => (
  <div className="flex h-screen bg-gray-100">
    {/* Sidebar */}
    <aside className="w-64 bg-white shadow-md flex flex-col">
      <div className="p-6 text-xl font-bold text-blue-600">Vapi Portal</div>
      <nav className="mt-4 flex-1">
        <a href="/admin" className="block py-3 px-6 hover:bg-gray-50 text-gray-700 hover:text-blue-600 font-medium transition-colors">Dashboard</a>
        <a href="/admin/phones" className="block py-3 px-6 hover:bg-gray-50 text-gray-700 hover:text-blue-600 font-medium transition-colors">Phone Numbers</a>
        <a href="/admin/kb" className="block py-3 px-6 hover:bg-gray-50 text-gray-700 hover:text-blue-600 font-medium transition-colors">Knowledge Base</a>
        <a href="/admin/agent" className="block py-3 px-6 hover:bg-gray-50 text-gray-700 hover:text-blue-600 font-medium transition-colors">Voice Agent</a>
      </nav>
      <div className="p-4 border-t border-gray-200">
        <a href="/customer" className="block w-full text-center py-2 px-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors text-sm font-semibold">
          View Customer Portal
        </a>
      </div>
    </aside>
    {/* Main Content */}
    <main className="flex-1 p-8 overflow-y-auto">
      {children}
    </main>
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/customer" />} />
        <Route path="/customer" element={<CustomerPortal />} />
        
        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout><Dashboard /></AdminLayout>} />
        <Route path="/admin/phones" element={<AdminLayout><PhoneNumbers /></AdminLayout>} />
        <Route path="/admin/kb" element={<AdminLayout><KnowledgeBase /></AdminLayout>} />
        <Route path="/admin/agent" element={<AdminLayout><VoiceAgent /></AdminLayout>} />
      </Routes>
    </Router>
  );
}

export default App;
