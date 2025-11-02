
#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, String, Vec, contractclient};

// Define the Identity Contract client interface manually
#[contractclient(name = "IdentityContractClient")]
pub trait IdentityContractTrait {
    fn has_role(env: Env, user: Address, role: String) -> bool;
    fn is_verified(env: Env, user: Address) -> bool;
}

#[contracttype]
#[derive(Clone)]
pub struct Checkpoint {
    pub timestamp: u64,
    pub status: String,
    pub verified_by: Address,
    pub metadata: String,
}

#[contracttype]
#[derive(Clone)]
pub struct Product {
    pub id: u64,
    pub name: String,
    pub created_by: Address,
    pub created_at: u64,
    pub current_holder: Address,
    pub checkpoints: Vec<Checkpoint>,
}

#[contracttype]
pub enum DataKey {
    Admin,
    IdentityContract,
    ProductCounter,
    Product(u64),
    Authority(Address),
}

#[contract]
pub struct SupplyChainContract;

#[contractimpl]
impl SupplyChainContract {
    /// Initialize the contract with admin and identity contract address
    pub fn initialize(env: Env, admin: Address, identity_contract: Address) {
        if env.storage().instance().has(&DataKey::Admin) {
            panic!("Contract already initialized");
        }
        
        env.storage().instance().set(&DataKey::Admin, &admin);
        env.storage().instance().set(&DataKey::IdentityContract, &identity_contract);
        env.storage().instance().set(&DataKey::ProductCounter, &0u64);
    }

    /// Add a trusted authority
    pub fn add_authority(env: Env, admin: Address, authority: Address) {
        admin.require_auth();
        
        let stored_admin: Address = env
            .storage()
            .instance()
            .get(&DataKey::Admin)
            .expect("Contract not initialized");
        
        if admin != stored_admin {
            panic!("Only admin can add authorities");
        }

        env.storage()
            .instance()
            .set(&DataKey::Authority(authority), &true);
    }

    /// Remove an authority
    pub fn remove_authority(env: Env, admin: Address, authority: Address) {
        admin.require_auth();
        
        let stored_admin: Address = env
            .storage()
            .instance()
            .get(&DataKey::Admin)
            .expect("Contract not initialized");
        
        if admin != stored_admin {
            panic!("Only admin can remove authorities");
        }

        env.storage()
            .instance()
            .remove(&DataKey::Authority(authority));
    }

    /// Check if an address is an authority
    pub fn is_authority(env: Env, address: Address) -> bool {
        env.storage()
            .instance()
            .get(&DataKey::Authority(address))
            .unwrap_or(false)
    }

    /// Create a new product (requires manufacturer role)
    pub fn create_product(
        env: Env,
        manufacturer: Address,
        product_name: String,
        metadata: String,
    ) -> u64 {
        manufacturer.require_auth();

        // Verify manufacturer role via identity contract
        let identity_contract_addr: Address = env
            .storage()
            .instance()
            .get(&DataKey::IdentityContract)
            .expect("Identity contract not set");

        let identity_client = IdentityContractClient::new(&env, &identity_contract_addr);
        let role = String::from_str(&env, "manufacturer");
        
        if !identity_client.has_role(&manufacturer, &role) {
            panic!("Caller is not a verified manufacturer");
        }

        // Generate product ID
        let mut counter: u64 = env
            .storage()
            .instance()
            .get(&DataKey::ProductCounter)
            .unwrap_or(0);
        
        counter += 1;
        env.storage().instance().set(&DataKey::ProductCounter, &counter);

        // Create initial checkpoint
        let mut checkpoints = Vec::new(&env);
        checkpoints.push_back(Checkpoint {
            timestamp: env.ledger().timestamp(),
            status: String::from_str(&env, "Created"),
            verified_by: manufacturer.clone(),
            metadata: metadata.clone(),
        });

        // Create product
        let product = Product {
            id: counter,
            name: product_name,
            created_by: manufacturer.clone(),
            created_at: env.ledger().timestamp(),
            current_holder: manufacturer,
            checkpoints,
        };

        env.storage()
            .instance()
            .set(&DataKey::Product(counter), &product);

        counter
    }

    /// Get product details
    pub fn get_product(env: Env, product_id: u64) -> Product {
        env.storage()
            .instance()
            .get(&DataKey::Product(product_id))
            .expect("Product not found")
    }

    /// Transfer custody of a product (requires logistics_partner role)
    pub fn transfer_custody(
        env: Env,
        current_holder: Address,
        product_id: u64,
        new_holder: Address,
    ) {
        current_holder.require_auth();

        // Verify logistics_partner role
        let identity_contract_addr: Address = env
            .storage()
            .instance()
            .get(&DataKey::IdentityContract)
            .expect("Identity contract not set");

        let identity_client = IdentityContractClient::new(&env, &identity_contract_addr);
        let role = String::from_str(&env, "logistics_partner");
        
        if !identity_client.has_role(&current_holder, &role) {
            panic!("Caller is not a verified logistics partner");
        }

        let mut product: Product = env
            .storage()
            .instance()
            .get(&DataKey::Product(product_id))
            .expect("Product not found");

        if product.current_holder != current_holder {
            panic!("Caller is not the current holder");
        }

        // Update product holder
        product.current_holder = new_holder.clone();

        // Add checkpoint
        product.checkpoints.push_back(Checkpoint {
            timestamp: env.ledger().timestamp(),
            status: String::from_str(&env, "Custody Transferred"),
            verified_by: current_holder,
            metadata: String::from_str(&env, ""),
        });

        env.storage()
            .instance()
            .set(&DataKey::Product(product_id), &product);
    }

    /// Verify a checkpoint (requires authority)
    pub fn verify_checkpoint(
        env: Env,
        authority: Address,
        product_id: u64,
        status: String,
        metadata: String,
    ) {
        authority.require_auth();

        // Check if caller is a registered authority
        if !Self::is_authority(env.clone(), authority.clone()) {
            panic!("Caller is not a registered authority");
        }

        let mut product: Product = env
            .storage()
            .instance()
            .get(&DataKey::Product(product_id))
            .expect("Product not found");

        // Add checkpoint
        product.checkpoints.push_back(Checkpoint {
            timestamp: env.ledger().timestamp(),
            status,
            verified_by: authority,
            metadata,
        });

        env.storage()
            .instance()
            .set(&DataKey::Product(product_id), &product);
    }

    /// Get complete product history
    pub fn get_product_history(env: Env, product_id: u64) -> Vec<Checkpoint> {
        let product: Product = env
            .storage()
            .instance()
            .get(&DataKey::Product(product_id))
            .expect("Product not found");

        product.checkpoints
    }

    /// Get admin address
    pub fn get_admin(env: Env) -> Address {
        env.storage()
            .instance()
            .get(&DataKey::Admin)
            .expect("Contract not initialized")
    }

    /// Get identity contract address
    pub fn get_identity_contract(env: Env) -> Address {
        env.storage()
            .instance()
            .get(&DataKey::IdentityContract)
            .expect("Contract not initialized")
    }
}

#[cfg(test)]
mod test;
