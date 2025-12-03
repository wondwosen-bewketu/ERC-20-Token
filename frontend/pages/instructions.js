import Link from 'next/link';

export default function Instructions() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <span className="font-bold text-sm text-white">MTK</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900">
              MyToken
            </h1>
          </div>
          <nav>
            <Link href="/dashboard" className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 transition-all text-sm text-gray-700">
              Dashboard
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6">
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold mb-2 text-gray-900">
                Setup Guide
              </h1>
              <p className="text-gray-600 text-sm">
                Step-by-step instructions for using MyToken
              </p>
            </div>
            
            <div className="space-y-5">
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="flex items-start mb-2">
                  <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-white font-bold text-xs">1</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm mb-1 text-gray-900">Start Local Blockchain</h3>
                    <div className="bg-gray-100 p-2 rounded text-xs font-mono text-gray-800">
                      npx hardhat node
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="flex items-start mb-2">
                  <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-white font-bold text-xs">2</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm mb-1 text-gray-900">Deploy Contract</h3>
                    <div className="bg-gray-100 p-2 rounded text-xs font-mono text-gray-800">
                      npx hardhat run scripts/deploy.js --network localhost
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="flex items-start mb-2">
                  <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-white font-bold text-xs">3</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm mb-1 text-gray-900">Configure MetaMask</h3>
                    <ul className="text-xs text-gray-600 space-y-1">
                      <li>• Network: Localhost 8545</li>
                      <li>• RPC URL: http://127.0.0.1:8545</li>
                      <li>• Chain ID: 31337</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="flex items-start mb-2">
                  <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-white font-bold text-xs">4</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm mb-1 text-gray-900">Start Frontend</h3>
                    <div className="bg-gray-100 p-2 rounded text-xs font-mono text-gray-800">
                      npm run dev
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded bg-blue-600 flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-white font-bold text-xs">5</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm mb-2 text-gray-900">Use Application</h3>
                    <p className="text-xs text-gray-600 mb-3">
                      Visit <Link href="/dashboard" className="text-blue-600 hover:underline">Dashboard</Link> and connect your wallet
                    </p>
                    <div className="text-center">
                      <Link href="/dashboard">
                        <button className="py-2 px-4 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold text-sm text-white">
                          Go to App
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-gray-200 mt-8">
        <div className="container mx-auto px-4 py-4 text-center text-gray-500 text-xs">
          <p>MyToken ERC-20 Contract</p>
        </div>
      </footer>
    </div>
  );
}