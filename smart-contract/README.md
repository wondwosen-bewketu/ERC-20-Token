# ERC-20 Token Backend Project

This project contains a complete implementation of an ERC-20 token smart contract with deployment scripts, tests, and interaction utilities.

## Requirements

- Node.js v18 or higher
- Hardhat
- An Ethereum wallet (MetaMask recommended for testing)
- Alchemy API key for Sepolia testnet deployment

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

Then edit the `.env` file to add your configuration:
- `LOCALHOST_RPC_URL`: Your localhost RPC URL (required)
- `ALCHEMY_API_KEY`: Your Alchemy API key for Sepolia testnet (required if using Alchemy)
- `SEPOLIA_RPC_URL`: Alternative RPC URL for Sepolia (required if not using Alchemy)
- `PRIVATE_KEY`: Your wallet private key for deployment (required)

Note: You must set either `ALCHEMY_API_KEY` or `SEPOLIA_RPC_URL` for Sepolia deployment.

## Running Local Blockchain

Start a local Hardhat network:

```bash
npx hardhat node
```

This will start a local Ethereum network. Make sure your `LOCALHOST_RPC_URL` in `.env` matches the URL shown in the output.

## Deployment

### Deploy to Localhost

```bash
npx hardhat run scripts/deploy.js --network localhost
```

### Deploy to Sepolia Testnet

1. Ensure your `.env` file has the required variables set
2. Run the deployment script:

```bash
npx hardhat run scripts/deploy.js --network sepolia
```

## Testing

Run the test suite:

```bash
npx hardhat test
```

The tests cover:
- Contract deployment
- Initial supply verification
- Token transfers
- Owner-only minting functionality
- Access control restrictions

## Interaction

After deployment, you can interact with the contract using the provided script:

```bash
node scripts/interact.js
```

This script will:
1. Display token information (name, symbol, decimals)
2. Show initial balances
3. Execute a transfer operation
4. Execute a mint operation
5. Display updated balances

The interaction script works with both localhost and Sepolia deployments.

## Frontend Integration

This project also includes a Next.js frontend application in the `/frontend` directory that provides a user interface for interacting with the token contract.

### Frontend Environment Variables

The frontend uses environment variables prefixed with `NEXT_PUBLIC_`. Create a `.env.local` file in the frontend directory:

```bash
cd ../frontend
cp .env.example .env.local
```

You must set at least one contract address:
- `NEXT_PUBLIC_CONTRACT_ADDRESS_LOCALHOST`: Contract address on localhost
- `NEXT_PUBLIC_CONTRACT_ADDRESS_SEPOLIA`: Contract address on Sepolia
- `NEXT_PUBLIC_CONTRACT_ADDRESS`: Default contract address

### Frontend Features:
- Connect to MetaMask wallet
- View token name, symbol, and balance
- Transfer tokens to other addresses
- Mint new tokens (owner only)

### Running the Frontend:
1. Navigate to the frontend directory: `cd ../frontend`
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open http://localhost:3000 in your browser

Note: The frontend automatically updates with the deployed contract address when you run the deployment script.

## Contract Features

- Standard ERC-20 functionality (transfer, balanceOf, etc.)
- Initial supply of 1000 tokens minted to the deployer
- Owner-only minting capability
- 18 decimal places precision
- Built-in access control using OpenZeppelin's Ownable contract

## Security

- Uses OpenZeppelin's battle-tested ERC-20 implementation
- Owner-only access control for minting
- Proper error handling and validation

## Project Structure

```
/smart-contract
    hardhat.config.js
    /contracts
        MyToken.sol
    /scripts
        deploy.js
        interact.js
    /test
        MyToken.test.js
    .env.example
    package.json
    README.md
```

## Key Components

### MyToken.sol
- Implements ERC-20 standard using OpenZeppelin contracts
- Mints 1000 tokens to deployer on construction
- Includes owner-only minting function

### deploy.js
- Deploys the MyToken contract
- Saves deployment address to deployment.json
- Updates frontend configuration with deployed address

### interact.js
- Loads deployed contract
- Demonstrates token interactions (balance checking, transfers, minting)

### MyToken.test.js
- Comprehensive test suite covering all contract functionality
- Tests deployment, transfers, minting, and access control

All tests are passing, confirming the contract works as expected.