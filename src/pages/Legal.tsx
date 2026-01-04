import React from 'react';

export const Legal: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-beige py-24 px-6">
      <div className="max-w-4xl mx-auto bg-white p-12 rounded-3xl shadow-lg">
        <h1 className="text-4xl font-heading font-black mb-12">Terms & Privacy</h1>
        
        <div className="space-y-12">
            <section>
                <h2 className="text-2xl font-bold mb-4">Terms of Service</h2>
                <p className="text-gray-600 mb-4">By accessing IGNXN, you agree to be bound by these terms. We reserve the right to modify these terms at any time.</p>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                    <li>All sales are final for customized items.</li>
                    <li>We are not responsible for misuse of our products.</li>
                    <li>Shipping times are estimates and not guarantees.</li>
                </ul>
            </section>

            <section>
                <h2 className="text-2xl font-bold mb-4">Privacy Policy</h2>
                <p className="text-gray-600 mb-4">Your privacy is important to us. We only collect information necessary to process your order.</p>
                <p className="text-gray-600">We do not sell your data to third parties. Custom images uploaded are deleted after production.</p>
            </section>
        </div>
      </div>
    </div>
  );
};