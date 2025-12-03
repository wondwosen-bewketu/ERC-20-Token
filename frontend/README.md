# MyToken ERC-20 Frontend

A modern, stylish frontend for interacting with the MyToken ERC-20 smart contract.

## Folder Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Button, Card, Input, etc.)
│   └── *.js            # Complex components (TokenInfo, TransactionForm, etc.)
├── contexts/           # React context providers (Web3 context)
├── hooks/              # Custom React hooks
├── layouts/            # Page layouts and templates
├── lib/                # Library files (ABI, config)
├── pages/              # Next.js pages
├── services/           # Business logic and API services
├── styles/             # Global styles and CSS utilities
└── utils/              # Utility functions
```

## Features

- Modern glass-morphism design with gradient accents
- Responsive layout that works on all devices
- Web3 integration with MetaMask
- Token transfer and minting functionality
- Real-time balance updates
- Transaction notifications
- Clean, reusable component architecture

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3002](http://localhost:3002) in your browser

## Available Scripts

- `npm run dev` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm run start` - Runs the built app in production mode
- `npm run lint` - Runs ESLint to check for code issues

## Components

### UI Components
- **Button** - Customizable button with multiple variants
- **Card** - Glass-morphism card container
- **Input** - Styled input field with labels and addons

### Feature Components
- **TokenInfo** - Displays token name, symbol, and user balance
- **TransactionForm** - Form for transferring or minting tokens
- **Notification** - Toast-style notifications for user feedback

## Styling

The app uses Tailwind CSS for styling with a custom color palette and glass-morphism effects. Key features include:

- Gradient backgrounds and text
- Animated blobs in the background
- Glass-morphism cards with backdrop blur
- Smooth transitions and hover effects
- Responsive design for all screen sizes

## Web3 Integration

The app uses React Context for Web3 state management:

- Automatic wallet connection detection
- Contract interaction through ethers.js
- Real-time balance and token data updates
- Error handling for transactions

## Environment Variables

Create a `.env.local` file with the following variables:

```
NEXT_PUBLIC_CONTRACT_ADDRESS_LOCALHOST=0x...
NEXT_PUBLIC_CONTRACT_ADDRESS=0x...
NEXT_PUBLIC_LOCALHOST_CHAIN_ID=31337
NEXT_PUBLIC_LOCALHOST_RPC_URL=http://127.0.0.1:8545
```