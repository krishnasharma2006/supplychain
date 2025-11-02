# Deployment Guide

## Quick Start Deployment

### One-Command Deployment

```bash
make deploy
```

This will:
1. Install Stellar CLI if needed
2. Configure Stellar testnet
3. Create and fund deployer account
4. Build both contracts
5. Deploy contracts to testnet
6. Initialize contracts
7. Verify deployments
8. Create frontend .env file
9. Save deployment information

### With Demo Data

```bash
# First deploy
make deploy

# Then setup demo accounts and products
make deploy-demo
```

---

## Manual Deployment Steps

### 1. Prerequisites

```bash
# Install Stellar CLI
cargo install --locked stellar-cli

# Add wasm32 target
rustup target add wasm32-unknown-unknown
```

### 2. Network Configuration

```bash
stellar network add \
  --global testnet \
  --rpc-url https://soroban-testnet.stellar.org:443 \
  --network-passphrase "Test SDF Network ; September 2015"
```

### 3. Create Deployer Account

```bash
# Generate keypair
stellar keys generate --global deployer --network testnet

# Fund account
stellar keys fund deployer --network testnet

# Get address
stellar keys address deployer
```

### 4. Build Contracts

```bash
make build
```

### 5. Deploy Identity Contract

```bash
stellar contract deploy \
  --wasm contracts/identity_contract/target/wasm32-unknown-unknown/release/identity_contract.wasm \
  --source deployer \
  --network testnet
```

Save the contract ID!

### 6. Initialize Identity Contract

```bash
stellar contract invoke \
  --id <IDENTITY_CONTRACT_ID> \
  --source deployer \
  --network testnet \
  -- \
  initialize \
  --admin $(stellar keys address deployer)
```

### 7. Deploy Supply Chain Contract

```bash
stellar contract deploy \
  --wasm contracts/supply_chain_contract/target/wasm32-unknown-unknown/release/supply_chain_contract.wasm \
  --source deployer \
  --network testnet
```

### 8. Initialize Supply Chain Contract

```bash
stellar contract invoke \
  --id <SUPPLY_CHAIN_CONTRACT_ID> \
  --source deployer \
  --network testnet \
  -- \
  initialize \
  --admin $(stellar keys address deployer) \
  --identity_contract <IDENTITY_CONTRACT_ID>
```

---

## Post-Deployment

### Update Frontend Configuration

The deployment script automatically creates `frontend/.env`:

```bash
VITE_IDENTITY_CONTRACT_ID=<your_id>
VITE_SUPPLY_CHAIN_CONTRACT_ID=<your_id>
VITE_NETWORK_PASSPHRASE=Test SDF Network ; September 2015
VITE_HORIZON_URL=https://horizon-testnet.stellar.org
VITE_SOROBAN_RPC_URL=https://soroban-testnet.stellar.org:443
VITE_NETWORK=testnet
```

### Run Frontend

```bash
cd frontend
npm install
npm run dev
```

Visit: http://localhost:3000

---

## Verification Commands

### Check Identity Contract

```bash
stellar contract invoke \
  --id <IDENTITY_CONTRACT_ID> \
  --source deployer \
  --network testnet \
  -- \
  get_admin
```

### Check Supply Chain Contract

```bash
stellar contract invoke \
  --id <SUPPLY_CHAIN_CONTRACT_ID> \
  --source deployer \
  --network testnet \
  -- \
  get_admin
```

---

## Demo Data Setup

### Create Demo Accounts

```bash
# Manufacturer
stellar keys generate --global manufacturer --network testnet
stellar keys fund manufacturer --network testnet

# Logistics Partner
stellar keys generate --global logistics --network testnet
stellar keys fund logistics --network testnet

# Authority
stellar keys generate --global authority --network testnet
stellar keys fund authority --network testnet
```

### Verify Participants

```bash
# Verify manufacturer
stellar contract invoke \
  --id <IDENTITY_ID> \
  --source deployer \
  --network testnet \
  -- \
  verify_participant \
  --admin $(stellar keys address deployer) \
  --user $(stellar keys address manufacturer) \
  --role "manufacturer"

# Verify logistics partner
stellar contract invoke \
  --id <IDENTITY_ID> \
  --source deployer \
  --network testnet \
  -- \
  verify_participant \
  --admin $(stellar keys address deployer) \
  --user $(stellar keys address logistics) \
  --role "logistics_partner"
```

### Add Authority

```bash
stellar contract invoke \
  --id <SUPPLY_ID> \
  --source deployer \
  --network testnet \
  -- \
  add_authority \
  --admin $(stellar keys address deployer) \
  --authority $(stellar keys address authority)
```

### Create Product

```bash
stellar contract invoke \
  --id <SUPPLY_ID> \
  --source manufacturer \
  --network testnet \
  -- \
  create_product \
  --manufacturer $(stellar keys address manufacturer) \
  --product_name "Test Product" \
  --metadata "Serial: TEST-001"
```

---

## Troubleshooting

### "Contract already initialized" Error

The contract was already initialized. This is safe to ignore.

### "insufficient balance" Error

Fund your account:
```bash
stellar keys fund <account_name> --network testnet
```

### Contract Not Found

Verify the contract ID is correct:
```bash
stellar contract inspect --id <CONTRACT_ID> --network testnet
```

---

## Production Deployment

For mainnet deployment:

1. Change network to `mainnet`
2. Use real XLM (not testnet)
3. Secure your keys properly
4. Test thoroughly on testnet first
5. Consider using hardware wallet for admin keys

```bash
# Add mainnet network
stellar network add \
  --global mainnet \
  --rpc-url https://soroban-mainnet.stellar.org:443 \
  --network-passphrase "Public Global Stellar Network ; September 2015"
```

---

## Files Generated

After deployment, you'll have:

- `deployment-info.txt` - Contract addresses and admin info
- `demo-accounts.txt` - Demo account information (if setup)
- `frontend/.env` - Frontend configuration

Keep these files secure!

---

## Need Help?

- Stellar Discord: https://discord.gg/stellar
- Soroban Docs: https://soroban.stellar.org/docs
- Project Issues: GitHub Issues
