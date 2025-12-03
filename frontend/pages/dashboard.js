import { useState, useEffect } from 'react';
import { useWeb3 } from '../contexts/Web3Context';
import { TokenService } from '../services/tokenService';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import TokenInfo from '../components/TokenInfo';
import TransactionForm from '../components/TransactionForm';
import Notification from '../components/Notification';

export default function Dashboard() {
  const { account, isConnected, isLoading, error, connectWallet, contract } = useWeb3();
  const [tokenService, setTokenService] = useState(null);
  const [tokenData, setTokenData] = useState({
    name: '',
    symbol: '',
    balance: null,
    totalSupply: null,
    owner: null
  });
  const [notification, setNotification] = useState({ message: '', type: 'info' });
  const [isProcessing, setIsProcessing] = useState(false);

  // Initialize token service when contract is available
  useEffect(() => {
    if (contract && account) {
      setTokenService(new TokenService(contract, account));
    }
  }, [contract, account]);

  // Load token data
  useEffect(() => {
    const loadTokenData = async () => {
      if (!tokenService) return;

      try {
        setIsProcessing(true);
        
        // Fetch all token data in parallel
        const [tokenInfo, balance, totalSupply, owner] = await Promise.all([
          tokenService.getTokenInfo(),
          tokenService.getBalance(),
          tokenService.getTotalSupply(),
          tokenService.getOwner()
        ]);

        setTokenData({
          name: tokenInfo.name,
          symbol: tokenInfo.symbol,
          balance: balance,
          totalSupply: totalSupply,
          owner: owner
        });
      } catch (err) {
        console.error('Error loading token data:', err);
        showNotification(`Error loading token data: ${err.message}`, 'error');
      } finally {
        setIsProcessing(false);
      }
    };

    loadTokenData();
  }, [tokenService]);

  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
  };

  const closeNotification = () => {
    setNotification({ message: '', type: 'info' });
  };

  const handleTransfer = async (recipient, amount) => {
    if (!tokenService) {
      showNotification('Wallet not connected', 'error');
      return;
    }

    try {
      setIsProcessing(true);
      showNotification('Processing transaction...', 'info');
      
      await tokenService.transferTokens(recipient, amount);
      
      showNotification('Tokens transferred successfully!', 'success');
      
      // Refresh balance after transfer
      const balance = await tokenService.getBalance();
      setTokenData(prev => ({ ...prev, balance }));
    } catch (err) {
      console.error('Error transferring tokens:', err);
      showNotification(err.message, 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  // Show connection error if present
  useEffect(() => {
    if (error) {
      showNotification(error, 'error');
    }
  }, [error]);

  return (
    <MainLayout>
      <div className="min-h-screen bg-white">
        {/* Notification */}
        <Notification 
          message={notification.message} 
          type={notification.type} 
          onClose={closeNotification} 
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="mx-auto w-16 h-16 rounded-xl bg-blue-600 flex items-center justify-center mb-4">
              <span className="font-bold text-xl text-white">MTK</span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">MyToken Dashboard</h1>
            <p className="text-gray-600">Manage your ERC-20 tokens with ease</p>
          </div>

          {!isConnected ? (
            <div className="max-w-md mx-auto">
              <Card>
                <div className="text-center py-8">
                  <div className="mx-auto w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Connect Your Wallet</h3>
                  <p className="text-gray-500 mb-6">To access your token dashboard, please connect your wallet</p>
                  <Button 
                    onClick={connectWallet} 
                    disabled={isLoading}
                    className="w-full"
                  >
                    {isLoading ? 'Connecting...' : 'Connect Wallet'}
                  </Button>
                </div>
              </Card>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Token Info */}
              <div className="lg:col-span-1">
                <TokenInfo 
                  tokenData={tokenData} 
                  account={account}
                  isProcessing={isProcessing}
                />
              </div>

              {/* Transfer Form */}
              <div className="lg:col-span-2">
                <TransactionForm 
                  onSubmit={handleTransfer}
                  isProcessing={isProcessing}
                  tokenSymbol={tokenData.symbol}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}