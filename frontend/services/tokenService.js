import { ethers } from 'ethers';

export class TokenService {
  constructor(contract, account) {
    this.contract = contract;
    this.account = account;
  }

  async getTokenInfo() {
    try {
      // Check if contract is valid before calling methods
      if (!this.contract) {
        throw new Error('Contract not initialized');
      }
      
      const [name, symbol, decimals] = await Promise.all([
        this.contract.name(),
        this.contract.symbol(),
        this.contract.decimals()
      ]);
      
      return { name, symbol, decimals: decimals.toNumber() };
    } catch (error) {
      console.error('Error fetching token info:', error);
      // Return default values to prevent app crash
      return { name: 'Unknown Token', symbol: 'UNK', decimals: 18 };
    }
  }

  async getBalance(accountAddress = this.account) {
    try {
      // Check if contract is valid before calling methods
      if (!this.contract) {
        throw new Error('Contract not initialized');
      }
      
      if (!accountAddress) {
        throw new Error('Account address is required');
      }
      
      const balance = await this.contract.balanceOf(accountAddress);
      return ethers.utils.formatUnits(balance, await this.contract.decimals());
    } catch (error) {
      console.error('Error fetching balance:', error);
      // Return default value to prevent app crash
      return '0';
    }
  }

  async getTotalSupply() {
    try {
      // Check if contract is valid before calling methods
      if (!this.contract) {
        throw new Error('Contract not initialized');
      }
      
      const supply = await this.contract.totalSupply();
      const decimals = await this.contract.decimals();
      return ethers.utils.formatUnits(supply, decimals);
    } catch (error) {
      console.error('Error fetching total supply:', error);
      // Return default value to prevent app crash
      return '0';
    }
  }

  async transferTokens(toAddress, amount) {
    try {
      // Validate inputs
      if (!this.contract) {
        throw new Error('Contract not initialized');
      }
      
      if (!toAddress) {
        throw new Error('Recipient address is required');
      }
      
      if (!amount || isNaN(amount) || parseFloat(amount) <= 0) {
        throw new Error('Valid amount is required');
      }
      
      // Check if toAddress is a valid Ethereum address
      if (!ethers.utils.isAddress(toAddress)) {
        throw new Error('Invalid recipient address format');
      }
      
      // Get decimals for proper amount conversion
      const decimals = await this.contract.decimals();
      const amountInWei = ethers.utils.parseUnits(amount.toString(), decimals);
      
      // Perform the transfer
      const transaction = await this.contract.transfer(toAddress, amountInWei);
      return await transaction.wait();
    } catch (error) {
      console.error('Error transferring tokens:', error);
      
      // Provide user-friendly error messages
      if (error.code === 'INVALID_ARGUMENT' && error.argument === 'name') {
        throw new Error('Invalid recipient address. Please check the address format.');
      }
      
      if (error.code === 'CALL_EXCEPTION') {
        throw new Error('Transaction failed. Please check your balance and gas fees.');
      }
      
      if (error.message.includes('user rejected')) {
        throw new Error('Transaction cancelled by user.');
      }
      
      // Re-throw with a user-friendly message if it's not a known error
      throw new Error(`Transfer failed: ${error.message || 'Unknown error occurred'}`);
    }
  }

  async getOwner() {
    try {
      // Check if contract is valid before calling methods
      if (!this.contract) {
        throw new Error('Contract not initialized');
      }
      
      return await this.contract.owner();
    } catch (error) {
      console.error('Error fetching owner:', error);
      // Return default value to prevent app crash
      return 'Unknown';
    }
  }
}