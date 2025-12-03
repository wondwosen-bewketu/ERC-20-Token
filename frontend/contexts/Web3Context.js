import { createContext, useContext, useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { MyTokenABI } from '../lib/abi';
import { CONTRACT_ADDRESS } from '../lib/config';

const Web3Context = createContext();

export function Web3Provider({ children }) {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const connectWallet = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        setIsLoading(true);
        setError(null);
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        
        const newProvider = new ethers.providers.Web3Provider(window.ethereum);
        const newSigner = newProvider.getSigner();
        const newAccount = await newSigner.getAddress();
        
        // Validate the contract address
        if (!CONTRACT_ADDRESS || CONTRACT_ADDRESS === '') {
          throw new Error('Contract address not configured');
        }
        
        const newContract = new ethers.Contract(CONTRACT_ADDRESS, MyTokenABI, newSigner);
        
        // Test contract connection
        try {
          await newContract.name();
        } catch (contractError) {
          console.warn('Contract connection test failed:', contractError);
          // Continue anyway, as the contract might be temporarily unavailable
        }
        
        setProvider(newProvider);
        setSigner(newSigner);
        setContract(newContract);
        setAccount(newAccount);
        setIsConnected(true);
        setIsLoading(false);
        
        return { success: true };
      } catch (error) {
        console.error('Error connecting wallet:', error);
        setError(error.message);
        setIsLoading(false);
        return { success: false, error: error.message };
      }
    } else {
      const errorMsg = 'Please install MetaMask!';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  const disconnect = () => {
    setProvider(null);
    setSigner(null);
    setContract(null);
    setAccount(null);
    setIsConnected(false);
    setError(null);
  };

  // Auto-connect if already connected
  useEffect(() => {
    const checkConnection = async () => {
      if (typeof window.ethereum !== 'undefined' && window.ethereum.selectedAddress) {
        await connectWallet();
      }
    };
    
    checkConnection();
  }, []);

  return (
    <Web3Context.Provider value={{
      provider,
      signer,
      contract,
      account,
      isConnected,
      isLoading,
      error,
      connectWallet,
      disconnect
    }}>
      {children}
    </Web3Context.Provider>
  );
}

export function useWeb3() {
  return useContext(Web3Context);
}