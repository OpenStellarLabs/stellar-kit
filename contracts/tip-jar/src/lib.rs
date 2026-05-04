#![no_std]
use soroban_sdk::{contract, contractimpl, contracttype, Address, Env, Symbol};

mod test;

// Storage keys for the contract
#[contracttype]
pub enum DataKey {
    Admin,
    TotalBalance,
}

// Contract struct
pub struct TipJar;

#[contractimpl]
impl TipJar {
    /// Initialize the contract with an admin address
    pub fn init(env: Env, admin: Address) {
        // Only initialize once
        if env.storage().instance().get(&DataKey::Admin).is_none() {
            env.storage().instance().set(&DataKey::Admin, &admin);
            env.storage().instance().set(&DataKey::TotalBalance, &0i128);
        }
    }

    /// Deposit a tip amount
    pub fn deposit(env: Env, amount: i128) {
        // Get current balance
        let mut balance = env.storage().instance().get(&DataKey::TotalBalance).unwrap_or(0i128);
        
        // Add deposit amount
        balance += amount;
        
        // Update storage
        env.storage().instance().set(&DataKey::TotalBalance, &balance);
    }

    /// Get the total balance (admin only)
    pub fn get_balance(env: Env, caller: Address) -> i128 {
        // Check if caller is admin
        let admin = env.storage().instance().get(&DataKey::Admin)
            .expect("Contract not initialized");
        
        if caller != admin {
            panic!("Only admin can view balance");
        }

        env.storage().instance().get(&DataKey::TotalBalance).unwrap_or(0i128)
    }

    /// Get the admin address
    pub fn get_admin(env: Env) -> Address {
        env.storage().instance().get(&DataKey::Admin)
            .expect("Contract not initialized")
    }
}
