#![cfg(test)]

use super::*;
use soroban_sdk::{testutils::Address as _, Env};

// Import the identity contract for testing
extern crate identity_contract;

#[test]
fn test_initialize() {
    let env = Env::default();
    let contract_id = env.register_contract(None, SupplyChainContract);
    let client = SupplyChainContractClient::new(&env, &contract_id);

    let admin = Address::generate(&env);
    let identity_contract = Address::generate(&env);

    client.initialize(&admin, &identity_contract);
    
    assert_eq!(client.get_admin(), admin);
    assert_eq!(client.get_identity_contract(), identity_contract);
}

#[test]
fn test_authority_management() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register_contract(None, SupplyChainContract);
    let client = SupplyChainContractClient::new(&env, &contract_id);

    let admin = Address::generate(&env);
    let authority = Address::generate(&env);
    let identity_contract = Address::generate(&env);

    client.initialize(&admin, &identity_contract);

    assert!(!client.is_authority(&authority));

    client.add_authority(&admin, &authority);
    assert!(client.is_authority(&authority));

    client.remove_authority(&admin, &authority);
    assert!(!client.is_authority(&authority));
}

#[test]
fn test_complete_workflow() {
    let env = Env::default();
    env.mock_all_auths();

    // Deploy identity contract
    let identity_contract_id = env.register_contract(None, identity_contract::IdentityContract);
    let identity_client = identity_contract::IdentityContractClient::new(&env, &identity_contract_id);

    // Deploy supply chain contract
    let supply_contract_id = env.register_contract(None, SupplyChainContract);
    let supply_client = SupplyChainContractClient::new(&env, &supply_contract_id);

    // Setup addresses
    let admin = Address::generate(&env);
    let manufacturer = Address::generate(&env);
    let logistics = Address::generate(&env);
    let authority = Address::generate(&env);

    // Initialize contracts
    identity_client.initialize(&admin);
    supply_client.initialize(&admin, &identity_contract_id);

    // Verify participants
    identity_client.verify_participant(
        &admin,
        &manufacturer,
        &String::from_str(&env, "manufacturer"),
    );
    identity_client.verify_participant(
        &admin,
        &logistics,
        &String::from_str(&env, "logistics_partner"),
    );

    // Add authority
    supply_client.add_authority(&admin, &authority);

    // Create product
    let product_id = supply_client.create_product(
        &manufacturer,
        &String::from_str(&env, "Laptop"),
        &String::from_str(&env, "Serial: ABC123"),
    );

    assert_eq!(product_id, 1);

    // Get product
    let product = supply_client.get_product(&product_id);
    assert_eq!(product.name, String::from_str(&env, "Laptop"));
    assert_eq!(product.created_by, manufacturer);

    // Verify checkpoint
    supply_client.verify_checkpoint(
        &authority,
        &product_id,
        &String::from_str(&env, "Quality Check Passed"),
        &String::from_str(&env, "Lab: QC-001"),
    );

    // Transfer custody
    supply_client.transfer_custody(&logistics, &product_id, &logistics);

    // Get product history
    let history = supply_client.get_product_history(&product_id);
    assert_eq!(history.len(), 3); // Created + Quality Check + Transfer
}

#[test]
#[should_panic(expected = "Caller is not a verified manufacturer")]
fn test_unauthorized_product_creation() {
    let env = Env::default();
    env.mock_all_auths();

    // Deploy identity contract
    let identity_contract_id = env.register_contract(None, identity_contract::IdentityContract);
    let identity_client = identity_contract::IdentityContractClient::new(&env, &identity_contract_id);

    // Deploy supply chain contract
    let supply_contract_id = env.register_contract(None, SupplyChainContract);
    let supply_client = SupplyChainContractClient::new(&env, &supply_contract_id);

    let admin = Address::generate(&env);
    let unauthorized_user = Address::generate(&env);

    // Initialize contracts
    identity_client.initialize(&admin);
    supply_client.initialize(&admin, &identity_contract_id);

    // Try to create product without being verified
    supply_client.create_product(
        &unauthorized_user,
        &String::from_str(&env, "Laptop"),
        &String::from_str(&env, "Serial: ABC123"),
    );
}

#[test]
#[should_panic(expected = "Caller is not a registered authority")]
fn test_unauthorized_checkpoint_verification() {
    let env = Env::default();
    env.mock_all_auths();

    let contract_id = env.register_contract(None, SupplyChainContract);
    let client = SupplyChainContractClient::new(&env, &contract_id);

    let admin = Address::generate(&env);
    let unauthorized = Address::generate(&env);
    let identity_contract = Address::generate(&env);

    client.initialize(&admin, &identity_contract);

    // Try to verify checkpoint without being an authority
    client.verify_checkpoint(
        &unauthorized,
        &1,
        &String::from_str(&env, "Test"),
        &String::from_str(&env, "Metadata"),
    );
}

#[test]
#[should_panic(expected = "Contract already initialized")]
fn test_double_initialization() {
    let env = Env::default();
    let contract_id = env.register_contract(None, SupplyChainContract);
    let client = SupplyChainContractClient::new(&env, &contract_id);

    let admin = Address::generate(&env);
    let identity_contract = Address::generate(&env);

    client.initialize(&admin, &identity_contract);
    // Try to initialize again
    client.initialize(&admin, &identity_contract);
}
