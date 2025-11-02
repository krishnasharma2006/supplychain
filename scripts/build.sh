#!/bin/bash

set -e

echo "🔨 Building Soroban Supply Chain Tracker Contracts..."
echo ""

# Build identity contract first
echo "📦 Building Identity Contract..."
cd contracts/identity_contract
cargo build --target wasm32-unknown-unknown --release
cd ../..

# Build supply chain contract
echo "📦 Building Supply Chain Contract..."
cd contracts/supply_chain_contract
cargo build --target wasm32-unknown-unknown --release
cd ../..

echo ""
echo "✅ Build completed successfully!"
echo ""
echo "WASM files generated:"
echo "  - contracts/identity_contract/target/wasm32-unknown-unknown/release/identity_contract.wasm"
echo "  - contracts/supply_chain_contract/target/wasm32-unknown-unknown/release/supply_chain_contract.wasm"
