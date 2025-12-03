// For local development
export const CONTRACT_ADDRESS_LOCALHOST = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS_LOCALHOST

// For Sepolia testnet
export const CONTRACT_ADDRESS_SEPOLIA = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS_SEPOLIA;

// Default contract address
export const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS || CONTRACT_ADDRESS_LOCALHOST;

// Network configuration
export const NETWORK_CONFIG = {
  localhost: {
    chainId: process.env.NEXT_PUBLIC_LOCALHOST_CHAIN_ID ? parseInt(process.env.NEXT_PUBLIC_LOCALHOST_CHAIN_ID) : 31337,
    name: "localhost",
    rpcUrl: process.env.NEXT_PUBLIC_LOCALHOST_RPC_URL || "http://127.0.0.1:8545"
  },
  sepolia: {
    chainId: process.env.NEXT_PUBLIC_SEPOLIA_CHAIN_ID ? parseInt(process.env.NEXT_PUBLIC_SEPOLIA_CHAIN_ID) : 11155111,
    name: "Sepolia",
    rpcUrl: process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL
  }
};