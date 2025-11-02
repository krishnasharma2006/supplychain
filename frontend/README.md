# Supply Chain Tracker Frontend

Modern React frontend for the Soroban Supply Chain Tracker.

## Features

- 🔐 **Freighter Wallet Integration** - Connect with Stellar wallets
- 📊 **Dashboard** - Real-time statistics and charts
- 📦 **Product Management** - Create and track products
- 🔍 **Product Tracking** - Complete journey visualization
- 👥 **Admin Panel** - Manage participants and authorities
- 🎨 **Modern UI** - Built with Tailwind CSS
- 📱 **Responsive Design** - Works on all devices

## Getting Started

### Install Dependencies

```bash
cd frontend
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build for Production

```bash
npm run build
```

## Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Layout.tsx
│   │   ├── Navbar.tsx
│   │   └── Sidebar.tsx
│   ├── contexts/           # React contexts
│   │   └── WalletContext.tsx
│   ├── pages/              # Page components
│   │   ├── Dashboard.tsx
│   │   ├── CreateProduct.tsx
│   │   ├── TrackProduct.tsx
│   │   ├── ProductDetails.tsx
│   │   └── AdminPanel.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── package.json
└── vite.config.ts
```

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **Freighter API** - Stellar wallet integration
- **Recharts** - Data visualization
- **React Toastify** - Notifications

## Connect to Smart Contracts

Update the contract addresses in your environment:

```typescript
// Add to .env.local
VITE_IDENTITY_CONTRACT_ADDRESS=your_identity_contract_address
VITE_SUPPLY_CHAIN_CONTRACT_ADDRESS=your_supply_chain_contract_address
VITE_NETWORK_PASSPHRASE=Test SDF Network ; September 2015
VITE_HORIZON_URL=https://horizon-testnet.stellar.org
```

## Pages Overview

### Dashboard
- Statistics overview
- Product trend charts
- Recent products table

### Create Product
- Form to register new products
- Metadata input
- Blockchain integration

### Track Product
- Search products by ID
- View complete journey
- Timeline visualization

### Product Details
- Complete product information
- Checkpoint history
- Verification details

### Admin Panel
- Verify participants
- Manage authorities
- Role assignment

## License

MIT
