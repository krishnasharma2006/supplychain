#!/bin/bash

set -e

echo "🧪 Running Tests for Soroban Supply Chain Tracker..."
echo ""

# Test identity contract
echo "Testing Identity Contract..."
cd contracts/identity_contract
cargo test
cd ../..

echo ""

# Test supply chain contract
echo "Testing Supply Chain Contract..."
cd contracts/supply_chain_contract
cargo test
cd ../..

echo ""
echo "✅ All tests passed!"
