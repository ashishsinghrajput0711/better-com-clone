'use client';

import { useState } from 'react';

export default function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState(300000);
  const [downPayment, setDownPayment] = useState(60000);
  const [loanTerm, setLoanTerm] = useState(30);
  const [interestRate, setInterestRate] = useState(6.5);
  const [propertyTax, setPropertyTax] = useState(265);
  const [homeInsurance, setHomeInsurance] = useState(100);
  const [hoaFees, setHoaFees] = useState(0);

  const calculatePayment = () => {
    const principal = homePrice - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;
    
    // Monthly mortgage payment (principal + interest)
    const mortgagePayment = principal * 
      (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    
    // Total monthly payment
    const totalPayment = mortgagePayment + propertyTax + homeInsurance + hoaFees;
    
    return {
      mortgage: mortgagePayment,
      total: totalPayment
    };
  };

  const payments = calculatePayment();

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Mortgage Calculator</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Home Price</label>
            <input
              type="range"
              min="50000"
              max="1000000"
              step="5000"
              value={homePrice}
              onChange={(e) => setHomePrice(Number(e.target.value))}
              className="w-full"
            />
            <div className="text-right">${homePrice.toLocaleString()}</div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Down Payment</label>
            <input
              type="range"
              min="0"
              max={homePrice}
              step="5000"
              value={downPayment}
              onChange={(e) => setDownPayment(Number(e.target.value))}
              className="w-full"
            />
            <div className="text-right">${downPayment.toLocaleString()}</div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Loan Term (years)</label>
            <select
              value={loanTerm}
              onChange={(e) => setLoanTerm(Number(e.target.value))}
              className="w-full p-2 border text-gray-600 border-gray-300 rounded-md"
            >
              <option value="15">15 years</option>
              <option value="30">30 years</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Interest Rate (%)</label>
            <input
              type="number"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full p-2 border text-gray-600  border-gray-600 rounded-md"
              step="0.1"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Property Tax ($/month)</label>
            <input
              type="number"
              value={propertyTax}
              onChange={(e) => setPropertyTax(Number(e.target.value))}
              className="w-full text-gray-600  p-2 border border-gray-300 rounded-md"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 text-gray-600  mb-1">Home Insurance ($/month)</label>
            <input
              type="number"
              value={homeInsurance}
              onChange={(e) => setHomeInsurance(Number(e.target.value))}
              className="w-full text-gray-600  p-2 border border-gray-300 rounded-md"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">HOA Fees ($/month)</label>
            <input
              type="number"
              value={hoaFees}
              onChange={(e) => setHoaFees(Number(e.target.value))}
              className="w-full text-gray-600  p-2 border border-gray-300 rounded-md"
            />
          </div>
        </div>

        <div>
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-green-600 mb-4">Monthly Payment</h3>
            <div className="text-3xl font-bold text-blue-600 mb-6">
              ${payments.total.toFixed(2)}
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-green-600">
                <span>Principal & Interest</span>
                <span>${payments.mortgage.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>Property Tax</span>
                <span>${propertyTax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>Home Insurance</span>
                <span>${homeInsurance.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>HOA Fees</span>
                <span>${hoaFees.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-300 pt-2 mt-2 text-green-600 font-semibold flex justify-between">
                <span>Total Monthly Payment</span>
                <span>${payments.total.toFixed(2)}</span>
              </div>
            </div>
            
            <button className="w-full bg-blue-600 text-white py-3 rounded-md mt-6 font-medium">
              Get Pre-Approved
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}