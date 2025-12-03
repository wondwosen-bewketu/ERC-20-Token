import { useState } from 'react';
import Card from './ui/Card';
import Input from './ui/Input';
import Button from './ui/Button';

export default function TransactionForm({ 
  onSubmit, 
  isProcessing, 
  tokenSymbol
}) {
  const [recipient, setRecipient] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(recipient, amount);
  };

  const resetForm = () => {
    setRecipient('');
    setAmount('');
  };

  return (
    <Card>
      <h3 className="text-lg font-bold mb-4 flex items-center text-gray-900">
        <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center mr-2">
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
          </svg>
        </div>
        Transfer Tokens
      </h3>
      <form onSubmit={handleSubmit}>
        <div className="space-y-4">
          <Input
            label="Recipient Address"
            placeholder="0x..."
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
          />
          <Input
            label="Amount"
            type="number"
            step="0.000000000000000001"
            placeholder="0.0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            addon={tokenSymbol}
          />
          <div className="flex space-x-3">
            <Button
              type="submit"
              variant="primary"
              isLoading={isProcessing}
              disabled={!recipient || !amount || isProcessing}
              className="flex-1"
            >
              Transfer Tokens
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={resetForm}
              disabled={isProcessing}
            >
              Clear
            </Button>
          </div>
        </div>
      </form>
    </Card>
  );
}