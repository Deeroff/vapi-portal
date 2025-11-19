import React, { useEffect, useState } from 'react';
import { getDashboardStats } from '../services/api';
import { Activity, Phone, Clock, DollarSign } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-lg shadow-md flex items-center space-x-4">
    <div className={`p-3 rounded-full ${color}`}>
      <Icon className="text-white" size={24} />
    </div>
    <div>
      <p className="text-gray-500 text-sm">{title}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await getDashboardStats();
      setStats(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="Active Calls" 
          value={stats?.activeCalls || 0} 
          icon={Activity} 
          color="bg-blue-500" 
        />
        <StatCard 
          title="Total Minutes" 
          value={stats?.totalMinutes || 0} 
          icon={Clock} 
          color="bg-green-500" 
        />
        <StatCard 
          title="Total Cost" 
          value={`$${stats?.totalCost || 0}`} 
          icon={DollarSign} 
          color="bg-purple-500" 
        />
      </div>
    </div>
  );
};

export default Dashboard;
