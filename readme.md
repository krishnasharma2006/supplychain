# Soroban Supply Chain Tracker

## Project Overview

A **Soroban Supply Chain Tracker** designed to create a single, immutable source of truth for a product's journey on the Stellar blockchain.

## The Problem We Solve

Traditional supply chain tracking systems suffer from the **"garbage in, garbage out" problem** - blockchain immutability is meaningless if the data recorded is untrustworthy or participants are fraudulent.

This project solves both dimensions of trust:
1. **Data Trust** - Ensuring status updates are verified by independent authorities
2. **Participant Trust** - Ensuring only verified users can interact with the platform

## Architecture

The system consists of **two smart contracts**:

### 1. Supply Chain Contract (Main Contract)
Manages products, their lifecycle, and checkpoint verification.

### 2. Identity Contract (Verification Contract)
Acts as a registry for verified participants with role-based attestations.

---

## Feature 1: Authoritative Oracle System

### Purpose
Solve the *data* trust problem by using trusted, third-party **"Authorities" (Oracles)** to verify product checkpoints instead of relying on self-reported data.

### How It Works

1. **Authority Registration**
   - The contract admin maintains an on-chain list of trusted `Authority` addresses
   - Examples: FedEx, Customs Office, IoT Sensors, Quality Control Labs

2. **Checkpoint Verification**
   - Only registered Authorities can call `verify_checkpoint(product_id, status)`
   - When a product physically passes a checkpoint, the corresponding oracle verifies it
   - Creates an immutable attestation in the product's history

3. **Attestation Record Format**
   ```
   {
     timestamp: 1699012345,
     status: "Verified: Cleared Customs",
     verified_by: 0xCustoms_Oracle_Address,
     metadata: "Container #12345, Port of Los Angeles"
   }
   ```

### Key Functions

```rust
// Admin function to add/remove authorities
fn add_authority(admin: Address, authority: Address)
fn remove_authority(admin: Address, authority: Address)

// Authority function to verify checkpoints
fn verify_checkpoint(
    authority: Address, 
    product_id: u64, 
    status: String, 
    metadata: String
)

// Query function
fn get_product_history(product_id: u64) -> Vec<Checkpoint>
```

### Problem Solved
Creates a **verifiable audit trail** that buyers can trust because status updates are attested by independent, trusted oracles rather than self-reported by sellers.

---

## Feature 2: Participant Verification System

### Purpose
Solve the *user* trust problem by ensuring only verified, legitimate participants can interact with the platform.

### How It Works

1. **Identity Contract Setup**
   - Separate contract maintains a registry of verified participants
   - Admin can grant role-based attestations (e.g., "manufacturer", "logistics_partner", "retailer")

2. **Cross-Contract Verification**
   - Before critical operations, the Supply Chain Contract calls the Identity Contract
   - Verification check: `identity_contract.has_role(caller_address, required_role)`
   - If check fails, the operation is rejected

3. **Gated Operations**
   - `create_product()` → Requires "manufacturer" role
   - `transfer_custody()` → Requires "logistics_partner" role
   - `verify_checkpoint()` → Requires "authority" role

### Identity Contract Functions

```rust
// Admin functions
fn verify_participant(admin: Address, user: Address, role: String)
fn revoke_participant(admin: Address, user: Address, role: String)

// Query functions
fn has_role(user: Address, role: String) -> bool
fn get_participant_roles(user: Address) -> Vec<String>
```

### Supply Chain Contract Integration

```rust
fn create_product(
    manufacturer: Address,
    product_name: String,
    metadata: String
) -> u64 {
    // Cross-contract call to verify manufacturer
    let is_verified = identity_contract.has_role(
        manufacturer, 
        "manufacturer"
    );
    
    if !is_verified {
        panic!("Caller is not a verified manufacturer");
    }
    
    // Proceed with product creation...
}
```

### Problem Solved
Prevents fraud and unauthorized access by gating the entire platform to only verified participants with proper attestations.

---

## Complete Smart Contract Structure

### Supply Chain Contract

#### Data Structures

```rust
struct Product {
    id: u64,
    name: String,
    created_by: Address,
    created_at: u64,
    current_holder: Address,
    checkpoints: Vec<Checkpoint>
}

struct Checkpoint {
    timestamp: u64,
    status: String,
    verified_by: Address,
    metadata: String
}
```

#### Core Functions

```rust
// Product Management
fn create_product(manufacturer: Address, name: String, metadata: String) -> u64
fn get_product(product_id: u64) -> Product
fn transfer_custody(current_holder: Address, product_id: u64, new_holder: Address)

// Authority Management
fn add_authority(admin: Address, authority: Address)
fn remove_authority(admin: Address, authority: Address)
fn is_authority(address: Address) -> bool

// Checkpoint Verification
fn verify_checkpoint(authority: Address, product_id: u64, status: String, metadata: String)
fn get_product_history(product_id: u64) -> Vec<Checkpoint>

// Configuration
fn initialize(admin: Address, identity_contract: Address)
```

### Identity Contract

#### Data Structures

```rust
struct Participant {
    address: Address,
    roles: Vec<String>,
    verified_at: u64,
    verified_by: Address
}
```

#### Core Functions

```rust
// Participant Management
fn verify_participant(admin: Address, user: Address, role: String)
fn revoke_participant(admin: Address, user: Address, role: String)

// Query Functions
fn has_role(user: Address, role: String) -> bool
fn get_participant_roles(user: Address) -> Vec<String>
fn is_verified(user: Address) -> bool

// Configuration
fn initialize(admin: Address)
```

---

## User Roles

| Role | Permissions | Examples |
|------|-------------|----------|
| `admin` | Manage authorities, verify participants | Platform owner |
| `manufacturer` | Create products | Factories, producers |
| `logistics_partner` | Transfer custody, verify checkpoints | FedEx, DHL, warehouses |
| `authority` | Verify checkpoints | Customs, quality control labs, IoT sensors |
| `retailer` | Receive products, verify final delivery | Stores, distributors |

---

## Typical Workflow

1. **Platform Setup**
   - Admin deploys both contracts
   - Admin verifies initial participants (manufacturers, logistics partners)
   - Admin adds trusted authorities (customs, shipping companies)

2. **Product Creation**
   - Verified manufacturer calls `create_product()`
   - System checks manufacturer role via Identity Contract
   - Product is created with initial checkpoint

3. **Supply Chain Journey**
   - Product moves through physical checkpoints
   - Trusted authorities call `verify_checkpoint()` at each stage
   - Each verification creates an immutable record

4. **Custody Transfers**
   - Verified logistics partners call `transfer_custody()`
   - System verifies their role before allowing transfer
   - Ownership is updated on-chain

5. **Verification by End Users**
   - Buyers/retailers query `get_product_history()`
   - Review complete, verified audit trail
   - Make informed purchasing decisions based on trusted data

---

## Security Features

- ✅ **Role-Based Access Control** - Only verified participants can perform critical operations
- ✅ **Cross-Contract Verification** - Real-time identity checks before each action
- ✅ **Oracle-Based Attestation** - Independent verification of product status
- ✅ **Immutable Audit Trail** - Complete history cannot be altered or deleted
- ✅ **Admin Controls** - Centralized management of authorities and participants
- ✅ **Address Authentication** - All actions tied to verified blockchain addresses

---

## Benefits

### For Manufacturers
- Build trust through verifiable product history
- Prevent counterfeiting
- Transparent supply chain visibility

### For Logistics Partners
- Streamlined verification process
- Automated compliance documentation
- Reduced fraud and disputes

### For Buyers/Retailers
- Verify product authenticity
- Access complete provenance data
- Make informed purchasing decisions

### For Platform Operators
- Prevent fraudulent participants
- Maintain platform integrity
- Scalable trust infrastructure

---

## Technology Stack

- **Blockchain**: Stellar
- **Smart Contract Platform**: Soroban
- **Language**: Rust
- **Development Tools**: soroban-sdk

---

## Implementation Requirements

### Contract 1: Identity Contract (`identity_contract`)
- Participant registry with role management
- Role verification functions
- Admin controls for adding/revoking roles

### Contract 2: Supply Chain Contract (`supply_chain_contract`)
- Product creation and management
- Authority management
- Checkpoint verification system
- Cross-contract calls to Identity Contract
- Product history queries

### Integration
- Supply Chain Contract must store Identity Contract address
- All privileged operations must verify caller through Identity Contract
- Authorities must be both registered in Supply Chain Contract AND verified in Identity Contract

---

## Future Enhancements

- **Multi-Signature Authority** - Require multiple oracles to verify critical checkpoints
- **Reputation System** - Track authority accuracy and reliability
- **Automated IoT Integration** - Direct sensor-to-blockchain verification
- **Privacy Features** - Selective disclosure of checkpoint metadata
- **Cross-Chain Bridge** - Verify products across multiple blockchains
- **Token Incentives** - Reward accurate oracle reporting

---

## Getting Started

### Prerequisites
```bash
# Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Add WASM target
rustup target add wasm32-unknown-unknown

# Install Soroban CLI
cargo install --locked soroban-cli
```

### Quick Start

```bash
# Install all dependencies
make install

# Build contracts
make build

# Run tests
make test

# Prepare for deployment
make deploy-prep

# Start frontend
make dev-frontend
```

### Manual Build Steps

```bash
# Build contracts
bash scripts/build.sh

# Run tests
bash scripts/test.sh

# Prepare deployment
bash scripts/deploy.sh
```

### Project Structure

```
supply_chain_tracker/
├── contracts/
│   ├── identity_contract/
│   │   ├── src/
│   │   │   ├── lib.rs
│   │   │   └── test.rs
│   │   └── Cargo.toml
│   └── supply_chain_contract/
│       ├── src/
│       │   ├── lib.rs
│       │   └── test.rs
│       └── Cargo.toml
├── frontend/                  # React frontend
├── scripts/
│   ├── build.sh
│   ├── test.sh
│   └── deploy.sh
├── Cargo.toml                # Workspace configuration
├── Makefile
└── README.md
```

### Running Tests

```bash
# Run all tests
cargo test

# Or use make command
make test

# Run specific contract tests
cd contracts/identity_contract && cargo test
cd contracts/supply_chain_contract && cargo test
```

### Deployment

1. **Configure environment:**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

2. **Build and optimize:**
   ```bash
   make deploy-prep
   ```

3. **Deploy to testnet:**
   Follow the instructions printed by the deploy script.

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:3000`

---

## Project Goal

Create a **high-trust ecosystem** where every product, every status update, and every participant is verified on-chain, solving the "garbage in, garbage out" problem that plagues traditional supply chain systems.

---

## License

MIT License

## Author

Krishna Sharma (@krishnasharma2006)

---

**Note to AI Assistant**: Please generate the complete implementation of both smart contracts with all functions, data structures, tests, and deployment scripts as described in this README. Ensure cross-contract functionality is properly implemented and all security features are in place.