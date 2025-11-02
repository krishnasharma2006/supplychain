#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, String, Vec};

#[contracttype]
#[derive(Clone)]
pub struct Participant {
    pub address: Address,
    pub roles: Vec<String>,
    pub verified_at: u64,
    pub verified_by: Address,
}

#[contracttype]
pub enum DataKey {
    Admin,
    Participant(Address),
}

#[contract]
pub struct IdentityContract;

#[contractimpl]
impl IdentityContract {
    /// Initialize the contract with an admin address
    pub fn initialize(env: Env, admin: Address) {
        if env.storage().instance().has(&DataKey::Admin) {
            panic!("Contract already initialized");
        }
        env.storage().instance().set(&DataKey::Admin, &admin);
    }

    /// Verify a participant and grant them a role
    pub fn verify_participant(env: Env, admin: Address, user: Address, role: String) {
        admin.require_auth();

        let stored_admin: Address = env
            .storage()
            .instance()
            .get(&DataKey::Admin)
            .expect("Contract not initialized");

        if admin != stored_admin {
            panic!("Only admin can verify participants");
        }

        let mut participant = env
            .storage()
            .instance()
            .get::<DataKey, Participant>(&DataKey::Participant(user.clone()))
            .unwrap_or(Participant {
                address: user.clone(),
                roles: Vec::new(&env),
                verified_at: env.ledger().timestamp(),
                verified_by: admin.clone(),
            });

        // Check if role already exists
        let mut role_exists = false;
        for i in 0..participant.roles.len() {
            if participant.roles.get(i).unwrap() == role {
                role_exists = true;
                break;
            }
        }

        if !role_exists {
            participant.roles.push_back(role);
        }

        env.storage()
            .instance()
            .set(&DataKey::Participant(user), &participant);
    }

    /// Revoke a role from a participant
    pub fn revoke_participant(env: Env, admin: Address, user: Address, role: String) {
        admin.require_auth();

        let stored_admin: Address = env
            .storage()
            .instance()
            .get(&DataKey::Admin)
            .expect("Contract not initialized");

        if admin != stored_admin {
            panic!("Only admin can revoke participants");
        }

        let participant = env
            .storage()
            .instance()
            .get::<DataKey, Participant>(&DataKey::Participant(user.clone()))
            .expect("Participant not found");

        let mut new_roles = Vec::new(&env);
        for i in 0..participant.roles.len() {
            let current_role = participant.roles.get(i).unwrap();
            if current_role != role {
                new_roles.push_back(current_role);
            }
        }

        let updated_participant = Participant {
            roles: new_roles,
            ..participant
        };

        env.storage()
            .instance()
            .set(&DataKey::Participant(user), &updated_participant);
    }

    /// Check if a user has a specific role
    pub fn has_role(env: Env, user: Address, role: String) -> bool {
        if let Some(participant) = env
            .storage()
            .instance()
            .get::<DataKey, Participant>(&DataKey::Participant(user))
        {
            for i in 0..participant.roles.len() {
                if participant.roles.get(i).unwrap() == role {
                    return true;
                }
            }
        }
        false
    }

    /// Get all roles for a participant
    pub fn get_participant_roles(env: Env, user: Address) -> Vec<String> {
        env.storage()
            .instance()
            .get::<DataKey, Participant>(&DataKey::Participant(user))
            .map(|p| p.roles)
            .unwrap_or(Vec::new(&env))
    }

    /// Check if a user is verified (has any role)
    pub fn is_verified(env: Env, user: Address) -> bool {
        env.storage()
            .instance()
            .has(&DataKey::Participant(user))
    }

    /// Get admin address
    pub fn get_admin(env: Env) -> Address {
        env.storage()
            .instance()
            .get(&DataKey::Admin)
            .expect("Contract not initialized")
    }
}