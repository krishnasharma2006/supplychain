#!/bin/bash

set -e

echo "🚀 Deploying Soroban Supply Chain Tracker Contracts..."
echo ""

# Build contracts first
echo "Building contracts..."
./scripts/build.sh

echo ""
echo "Optimizing WASM files..."
soroban contract optimize --wasm contracts/identity_contract/target/wasm32-unknown-unknown/release/identity_contract.wasm
soroban contract optimize --wasm contracts/supply_chain_contract/target/wasm32-unknown-unknown/release/supply_chain_contract.wasm

echo ""
echo "✅ Contracts are ready for deployment!"
echo ""
echo "📋 Deployment Steps:"
echo ""
echo "1️⃣  Deploy Identity Contract:"
echo "   soroban contract deploy \\"
echo "     --wasm contracts/identity_contract/target/wasm32-unknown-unknown/release/identity_contract.optimized.wasm \\"
echo "     --network testnet \\"
echo "     --source YOUR_SECRET_KEY"
echo ""
echo "2️⃣  Initialize Identity Contract:"
echo "   soroban contract invoke \\"
echo "     --id <IDENTITY_CONTRACT_ID> \\"
echo "     --network testnet \\"
echo "     --source YOUR_SECRET_KEY \\"
echo "     -- initialize \\"
echo "     --admin YOUR_PUBLIC_KEY"
echo ""
echo "3️⃣  Deploy Supply Chain Contract:"
echo "   soroban contract deploy \\"
echo "     --wasm contracts/supply_chain_contract/target/wasm32-unknown-unknown/release/supply_chain_contract.optimized.wasm \\"
echo "     --network testnet \\"
echo "     --source YOUR_SECRET_KEY"
echo ""
echo "4️⃣  Initialize Supply Chain Contract:"
echo "   soroban contract invoke \\"
echo "     --id <SUPPLY_CHAIN_CONTRACT_ID> \\"
echo "     --network testnet \\"
echo "     --source YOUR_SECRET_KEY \\"
echo "     -- initialize \\"
echo "     --admin YOUR_PUBLIC_KEY \\"
echo "     --identity_contract <IDENTITY_CONTRACT_ID>"
echo ""
echo "💡 Save the contract IDs for your frontend configuration!"
