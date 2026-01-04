import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from '../App';

export const ComingSoon: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-brand-black flex flex-col items-center justify-center text-white text-center px-6">
       <button onClick={() => navigate(-1)} className="absolute top-24 left-6 flex items-center gap-2 text-gray-400 hover:text-white font-bold">
         <ArrowLeft size={20} /> Back
       </button>
       <h1 className="text-6xl font-heading font-black mb-4">COMING SOON</h1>
       <p className="text-xl text-gray-400 max-w-lg">We are curating a premium selection of flints, wicks, and cases. Stay tuned.</p>
    </div>
  );
};