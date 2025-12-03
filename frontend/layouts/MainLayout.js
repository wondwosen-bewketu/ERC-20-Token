import Head from 'next/head';
import Link from 'next/link';
import { useWeb3 } from '../contexts/Web3Context';

export default function MainLayout({ children, title = "MyToken - ERC20 Token" }) {
  const { account, isConnected, disconnect } = useWeb3();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-white overflow-hidden">
      <Head>
        <title>{title}</title>
        <meta name="description" content="MyToken ERC20 Token Interface" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-purple-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-52 h-52 bg-cyan-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/3 w-44 h-44 bg-pink-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <header className="relative z-10 border-b border-gray-800/50 backdrop-blur-sm bg-gray-900/30">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-cyan-400 to-blue-500 flex items-center justify-center">
              <span className="font-bold text-sm">MTK</span>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              MyToken
            </h1>
          </div>
          <nav className="flex items-center space-x-4">
            <Link href="/" className="px-3 py-1.5 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-all text-sm">
              Dashboard
            </Link>
            <Link href="/instructions" className="px-3 py-1.5 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 transition-all text-sm">
              Guide
            </Link>
            {isConnected && (
              <button 
                onClick={disconnect}
                className="px-3 py-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 transition-all text-sm border border-red-500/30"
              >
                Disconnect
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 relative z-10">
        {children}
      </main>

      <footer className="relative z-10 border-t border-gray-800/50 backdrop-blur-sm bg-gray-900/30 mt-8">
        <div className="container mx-auto px-4 py-4 text-center text-gray-500 text-xs">
          <p className="mb-1">MyToken ERC-20 Contract</p>
          {isConnected && account && (
            <p>
              Connected: {account.substring(0, 8)}...{account.substring(account.length - 6)}
            </p>
          )}
        </div>
      </footer>

      <style jsx global>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(20px, -30px) scale(1.1); }
          66% { transform: translate(-15px, 15px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </div>
  );
}