#[cfg(test)]
mod tests {
    use super::*;
    use soroban_sdk::{Address, Env};

    #[test]
    fn test_tip_jar() {
        let env = Env::default();
        let contract_id = env.register_contract(None, TipJar);
        let client = TipJarClient::new(&env, &contract_id);

        // Create admin address
        let admin = Address::generate(&env);
        
        // Initialize contract
        client.init(&admin);
        
        // Verify admin is set
        assert_eq!(client.get_admin(), admin);

        // Test deposit
        client.deposit(&100);
        client.deposit(&50);

        // Test get_balance (as admin)
        assert_eq!(client.get_balance(&admin), 150);

        // Test unauthorized access
        let unauthorized = Address::generate(&env);
        let result = std::panic::catch_unwind(|| {
            client.get_balance(&unauthorized);
        });
        assert!(result.is_err());
    }

    #[test]
    fn test_initialization() {
        let env = Env::default();
        let contract_id = env.register_contract(None, TipJar);
        let client = TipJarClient::new(&env, &contract_id);

        // Create admin address
        let admin = Address::generate(&env);
        
        // Initialize contract
        client.init(&admin);
        
        // Test that initialization works only once
        let another_admin = Address::generate(&env);
        client.init(&another_admin); // Should not change the admin
        
        // Verify original admin is still set
        assert_eq!(client.get_admin(), admin);
    }
}
