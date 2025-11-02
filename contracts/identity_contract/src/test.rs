#![cfg(test)]

use super::*;
use soroban_sdk::{testutils::Address as _, Address, Env, String};

#[test]
fn test_initialize() {
    let env = Env::default();
    let contract_id = env.register_contract(None, IdentityContract);
    let client = IdentityContractClient::new(&env, &contract_id);

    let admin = Address::generate(&env);

    client.initialize(&admin);
    
    assert_eq!(client.get_admin(), admin);
}

#[test]
#[should_panic(expected = "Contract already initialized")]
fn test_double_initialize() {
    let env = Env::default();
    let contract_id = env.register_contract(None, IdentityContract);
    let client = IdentityContractClient::new(&env, &contract_id);

    let admin = Address::generate(&env);

    client.initialize(&admin);
    client.initialize(&admin);
}

#[test]
fn test_verify_participant() {
    let env = Env::default();
    env.mock_all_auths();
    
    let contract_id = env.register_contract(None, IdentityContract);
    let client = IdentityContractClient::new(&env, &contract_id);

    let admin = Address::generate(&env);
    let user = Address::generate(&env);
    let role = String::from_str(&env, "manufacturer");

    client.initialize(&admin);
    client.verify_participant(&admin, &user, &role);

    assert!(client.has_role(&user, &role));
    assert!(client.is_verified(&user));
}

#[test]
fn test_multiple_roles() {
    let env = Env::default();
    env.mock_all_auths();
    
    let contract_id = env.register_contract(None, IdentityContract);
    let client = IdentityContractClient::new(&env, &contract_id);

    let admin = Address::generate(&env);
    let user = Address::generate(&env);
    let role1 = String::from_str(&env, "manufacturer");
    let role2 = String::from_str(&env, "logistics_partner");

    client.initialize(&admin);
    client.verify_participant(&admin, &user, &role1);
    client.verify_participant(&admin, &user, &role2);

    let roles = client.get_participant_roles(&user);
    assert_eq!(roles.len(), 2);
    assert!(client.has_role(&user, &role1));
    assert!(client.has_role(&user, &role2));
}

#[test]
fn test_revoke_participant() {
    let env = Env::default();
    env.mock_all_auths();
    
    let contract_id = env.register_contract(None, IdentityContract);
    let client = IdentityContractClient::new(&env, &contract_id);

    let admin = Address::generate(&env);
    let user = Address::generate(&env);
    let role = String::from_str(&env, "manufacturer");

    client.initialize(&admin);
    client.verify_participant(&admin, &user, &role);
    assert!(client.has_role(&user, &role));

    client.revoke_participant(&admin, &user, &role);
    assert!(!client.has_role(&user, &role));
}

#[test]
fn test_non_verified_user() {
    let env = Env::default();
    
    let contract_id = env.register_contract(None, IdentityContract);
    let client = IdentityContractClient::new(&env, &contract_id);

    let admin = Address::generate(&env);
    let user = Address::generate(&env);
    let role = String::from_str(&env, "manufacturer");

    client.initialize(&admin);

    assert!(!client.has_role(&user, &role));
    assert!(!client.is_verified(&user));
}
