import Card from '../components/ui/Card';

export default function TokenInfo({ tokenName, tokenSymbol, balance, account }) {
  return (
    <Card>
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center mr-3">
            <span className="font-bold text-white">MTK</span>
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">{tokenName}</h2>
            <p className="text-gray-600 text-sm">{tokenSymbol}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-gray-600 text-xs">Balance</p>
          <p className="text-xl font-bold text-gray-900">
            {balance || '0'} <span className="text-sm">{tokenSymbol}</span>
          </p>
        </div>
      </div>
      <div className="flex items-center text-xs text-gray-600 bg-gray-100 rounded-lg py-2 px-3">
        {account?.substring(0, 6)}...{account?.substring(account.length - 4)}
      </div>
    </Card>
  );
}