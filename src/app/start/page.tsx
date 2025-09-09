'use client';

import { useState } from 'react';

export default function Start() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    purpose: '',
    propertyType: '',
    priceRange: '',
    creditScore: '',
    timeline: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-3xl font-bold text-center text-gray-600 mb-2">Let us get started</h1>
          <p className="text-gray-600 text-center mb-8">Answer a few questions to see your options</p>
          
          <div className="mb-8">
            <div className="flex justify-between mb-4">
              {[1, 2, 3].map(i => (
                <div key={i} className={`w-1/3 h-2 mx-1 rounded-full ${i <= step ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
              ))}
            </div>
          </div>

          {step === 1 && (
            <div>
              <h2 className="text-xl text-gray-600 font-semibold mb-6">What is the purpose of your mortgage?</h2>
              <div className="space-y-4 text-gray-600">
                {['Home purchase', 'Refinance', 'Home equity'].map(option => (
                  <button
                    key={option}
                    onClick={() => {
                      setFormData({...formData, purpose: option});
                      nextStep();
                    }}
                    className="w-full text-left p-4 border border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-xl font-semibold mb-6 text-gray-600">What type of property are you interested in?</h2>
              <div className="space-y-4 text-gray-600">
                {['Single-family home', 'Condo', 'Townhome', 'Multi-family home'].map(option => (
                  <button
                    key={option}
                    onClick={() => {
                      setFormData({...formData, propertyType: option});
                      nextStep();
                    }}
                    className="w-full text-left p-4 border border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
                  >
                    {option}
                  </button>
                ))}
              </div>
              <button onClick={prevStep} className="mt-8 text-blue-600 font-medium">
                Back
              </button>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-xl font-semibold mb-6 text-gray-600">What is your estimated credit score?</h2>
              <select 
                name="creditScore"
                value={formData.creditScore}
                onChange={handleInputChange}
                className="w-full p-4 border text-gray-600 border-gray-300 rounded-lg mb-6"
              >
                <option value="">Select credit score range</option>
                <option value="excellent">Excellent (720+)</option>
                <option value="good">Good (680-719)</option>
                <option value="fair">Fair (620-679)</option>
                <option value="poor">Poor (619 or below)</option>
                <option value="unknown">I do not know</option>
              </select>
              
              <div className="flex justify-between">
                <button onClick={prevStep} className="text-blue-600 font-medium">
                  Back
                </button>
                <button 
                  onClick={nextStep}
                  disabled={!formData.creditScore}
                  className="bg-blue-600 text-white px-6 py-2 rounded-md disabled:bg-gray-300"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step > 3 && (
            <div className="text-center py-8">
              <svg className="w-16 h-16 text-green-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h2 className="text-2xl text-gray-600 font-semibold mb-4">Thank you!</h2>
              <p className="text-gray-600 mb-6">We have received your information and will help you find the best mortgage options.</p>
              <button className="bg-blue-600 text-white px-6 py-3 rounded-md font-medium">
                View Your Options
              </button>
            </div>
          )}
        </div>
        
        <div className="bg-white rounded-lg shadow-md text-gray-600 p-8 mt-8">
          <h2 className="text-xl font-semibold mb-4">Why choose Better?</h2>
          <ul className="space-y-3">
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              <span>No hidden fees</span>
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              <span>Fast pre-approval in minutes</span>
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              <span>24/7 online support</span>
            </li>
            <li className="flex items-center">
              <span className="text-green-500 mr-2">✓</span>
              <span>Competitive rates</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}