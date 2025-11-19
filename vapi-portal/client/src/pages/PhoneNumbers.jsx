import React, { useEffect, useState } from 'react';
import { getPhones, provisionPhone } from '../services/api';
import { Phone, Plus } from 'lucide-react';

const PhoneNumbers = () => {
  const [phones, setPhones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isProvisioning, setIsProvisioning] = useState(false);

  useEffect(() => {
    fetchPhones();
  }, []);

  const fetchPhones = async () => {
    try {
      const res = await getPhones();
      setPhones(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleProvision = async () => {
    setIsProvisioning(true);
    try {
      await provisionPhone('415'); // Mock area code
      await fetchPhones();
    } catch (error) {
      console.error(error);
      alert('Failed to provision number');
    } finally {
      setIsProvisioning(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Phone Numbers</h1>
        <button 
          onClick={handleProvision}
          disabled={isProvisioning}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700 disabled:opacity-50"
        >
          <Plus size={20} className="mr-2" />
          {isProvisioning ? 'Provisioning...' : 'Buy Number'}
        </button>
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Number</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Provider</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {phones.map((phone) => (
                <tr key={phone.id}>
                  <td className="px-6 py-4 whitespace-nowrap flex items-center">
                    <Phone size={16} className="mr-2 text-gray-400" />
                    {phone.number}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">{phone.provider}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      Active
                    </span>
                  </td>
                </tr>
              ))}
              {phones.length === 0 && (
                <tr>
                  <td colSpan="3" className="px-6 py-4 text-center text-gray-500">No phone numbers found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PhoneNumbers;
