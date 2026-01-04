import React, { useState } from 'react';
import { InventoryData, StockStatus } from '../types';
import { ArrowLeft, Save } from 'lucide-react';
import { useNavigate } from '../App';

interface AdminProps {
  inventory: InventoryData;
  updateInventory: (id: string, status: StockStatus) => void;
}

export const Admin: React.FC<AdminProps> = ({ inventory, updateInventory }) => {
  const navigate = useNavigate();
  const [targetId, setTargetId] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<StockStatus>('IN_STOCK');

  const handleUpdate = () => {
    if (!targetId) return;
    updateInventory(targetId, selectedStatus);
    setTargetId('');
    alert(`Updated ${targetId} to ${selectedStatus}`);
  };

  const handleGlobalUpdate = (status: StockStatus) => {
    updateInventory('GLOBAL', status);
    alert(`Updated Global Default to ${status}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
           <button onClick={() => navigate('/')} className="flex items-center gap-2 text-gray-600 font-bold hover:text-black">
             <ArrowLeft size={20} /> Exit Admin
           </button>
           <h1 className="text-3xl font-heading font-black">Stock Management</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            {/* Global Settings */}
            <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h2 className="text-xl font-bold mb-4">Global Default Status</h2>
                <p className="text-gray-500 mb-6 text-sm">This setting applies to all products unless specifically overridden.</p>
                <div className="space-y-3">
                    {['IN_STOCK', 'LOW_STOCK', 'OUT_OF_STOCK'].map((status) => (
                        <button 
                            key={status}
                            onClick={() => handleGlobalUpdate(status as StockStatus)}
                            className={`w-full py-3 rounded-lg font-bold border-2 transition-all ${
                                (inventory['GLOBAL'] || 'IN_STOCK') === status 
                                ? 'border-brand-black bg-brand-black text-white' 
                                : 'border-gray-200 text-gray-600 hover:border-gray-400'
                            }`}
                        >
                            {status.replace(/_/g, ' ')}
                        </button>
                    ))}
                </div>
            </div>

            {/* Individual Product Update */}
            <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h2 className="text-xl font-bold mb-4">Product Override</h2>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-bold text-gray-500 mb-1">Product ID (e.g. LIG-001)</label>
                        <input 
                            type="text" 
                            value={targetId}
                            onChange={(e) => setTargetId(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg font-mono font-bold"
                            placeholder="Enter ID..."
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-500 mb-1">Status</label>
                        <select 
                            value={selectedStatus}
                            onChange={(e) => setSelectedStatus(e.target.value as StockStatus)}
                            className="w-full p-3 border border-gray-300 rounded-lg font-bold"
                        >
                            <option value="IN_STOCK">IN STOCK</option>
                            <option value="LOW_STOCK">LOW STOCK</option>
                            <option value="OUT_OF_STOCK">OUT OF STOCK</option>
                        </select>
                    </div>
                    <button 
                        onClick={handleUpdate}
                        className="w-full py-3 bg-brand-orange text-brand-black font-black uppercase rounded-lg hover:bg-brand-red hover:text-white transition-colors flex items-center justify-center gap-2"
                    >
                        <Save size={18} /> Update Product
                    </button>
                </div>
            </div>
        </div>

        {/* Current Overrides List */}
        <div className="mt-8 bg-white p-6 rounded-2xl shadow-sm">
            <h2 className="text-xl font-bold mb-4">Active Overrides</h2>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-gray-200 text-gray-500 text-sm">
                            <th className="py-2">Product ID</th>
                            <th className="py-2">Status</th>
                            <th className="py-2">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.entries(inventory).map(([key, value]) => {
                            if (key === 'GLOBAL') return null;
                            return (
                                <tr key={key} className="border-b border-gray-100 last:border-0">
                                    <td className="py-3 font-mono font-bold text-sm">{key}</td>
                                    <td className="py-3">
                                        <span className={`px-2 py-1 rounded text-xs font-bold ${
                                            value === 'IN_STOCK' ? 'bg-green-100 text-green-700' :
                                            value === 'LOW_STOCK' ? 'bg-orange-100 text-orange-700' :
                                            'bg-red-100 text-red-700'
                                        }`}>
                                            {value}
                                        </span>
                                    </td>
                                    <td className="py-3">
                                        <button 
                                            onClick={() => updateInventory(key, 'IN_STOCK')} // Technically resetting to default would be better, but setting to IN_STOCK is fine for now
                                            className="text-xs text-red-500 hover:underline font-bold"
                                        >
                                            Reset
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                        {Object.keys(inventory).length <= (inventory['GLOBAL'] ? 1 : 0) && (
                            <tr>
                                <td colSpan={3} className="py-4 text-center text-gray-400 italic">No individual product overrides active.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
      </div>
    </div>
  );
};