import MortgageCalculator from '@/components/MortgageCalculator';

export default function MortgageCalculatorPage() {
  return (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl text-gray-600 font-bold mb-4">Mortgage Calculator</h1>
          <p className="text-xl text-gray-600">
            Estimate your monthly mortgage payments with our easy-to-use calculator
          </p>
        </div>
        
        <MortgageCalculator />
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-600">Simple steps to get pre-approved</h3>
            <div className="space-y-4">
              <div>
                <h4 className="text-gray-600 font-medium mb-2">1. Share a few details</h4>
                <p className="text-gray-600 text-sm">Tell us about your income, credit, and home goals—it takes as little as 3 minutes and would not affect your credit score.</p>
              </div>
              <div>
                <h4 className="font-medium mb-2 text-gray-600">2. See your homebuying budget</h4>
                <p className="text-gray-600 text-sm">In minutes, we will show you exactly how much you can get pre-approved for—so you know your price range before you shop.</p>
              </div>
              <div>
                <h4 className="font-medium mb-2 text-gray-600">3. Get your pre-approval letter</h4>
                <p className="text-gray-600 text-sm">Download your letter instantly and start touring homes with confidence (and a stronger offer in hand).</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-600">Expert opinions</h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-medium mb-2 text-gray-600">Should I wait for a better market?</h4>
                <p className="text-gray-600 text-sm text-gray-600">If you are buying a home, focus on what works for your budget and lifestyle right now instead of waiting for the perfect market.</p>
              </div>
              <div>
                <h4 className="font-medium mb-2 text-gray-600">Is it true rates will drop?</h4>
                <p className="text-gray-600 text-sm">We have been hearing that for 3+ years, and many buyers have missed out on their dream home waiting for that magic moment.</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-600">Why choose Better?</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span className="text-gray-600">Best Lender for Affordability 2024 (Wall Street Journal)</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span className="text-gray-600">$100B+ home loans funded online</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span className="text-gray-600">400,000+ customers proudly served</span>
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                <span className="text-gray-600">Competitive rates and transparent pricing</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}