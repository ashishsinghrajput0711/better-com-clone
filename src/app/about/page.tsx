export default function About() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-12">Our Mission</h1>
        
        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
          <p className="text-xl text-gray-600 font-bold text-center mb-6">
            We are making homeownership simpler, faster — and most importantly, more accessible for all Americans.
          </p>
          <p className="text-gray-600 text-center">
            The traditional processes around homeownership are opaque and stressful. Fees are not transparent and some are simply outrageous in size. 
            Traditional mortgage lending is rife with unnecessary fees and slow, painful processes.
          </p>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Company Timeline</h2>
          
          <div className="space-y-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-blue-600 mb-2">2014</h3>
              <p className="text-gray-600">After Vishal Garg is first attempt to purchase his own dream home, he quickly realized that the homebuying process is unnecessarily broken. This inspired him to found Better.com.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-blue-600 mb-2">2015</h3>
              <p className="text-gray-600">Better Mortgage funds its first mortgage loan entirely online (without a single phone call!).</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-blue-600 mb-2">2016</h3>
              <p className="text-gray-600">Better Mortgage becomes a Fannie Mae approved seller + servicer and establishes relationships with top mortgage investors.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-blue-600 mb-2">2022</h3>
              <p className="text-gray-600">Better Mortgage becomes the first fintech to fund $100B home loans entirely online.</p>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-blue-600 mb-2">2023</h3>
              <p className="text-gray-600">Better Mortgage launches One Day Mortgage: The first offering to customers to go from application to full mortgage Commitment Letter within 24 hours vs. typical industry process of 30+ days.</p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 p-8 rounded-lg">
          <h2 className="text-3xl font-bold mb-6 text-gray-600" >Backed By</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white p-4 rounded-md shadow-sm h-24 flex items-center justify-center">
              <span className="font-semibold text-blue-600">SoftBank</span>
            </div>
            <div className="bg-white p-4 rounded-md shadow-sm h-24 flex items-center justify-center">
              <span className="font-semibold text-blue-600">Activant Capital</span>
            </div>
            <div className="bg-white p-4 rounded-md shadow-sm h-24 flex items-center justify-center">
              <span className="font-semibold text-blue-600">Pine Brook</span>
            </div>
            <div className="bg-white p-4 rounded-md shadow-sm h-24 flex items-center justify-center">
              <span className="font-semibold text-blue-600">Novator</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}