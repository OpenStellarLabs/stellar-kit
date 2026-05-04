.PHONY: build test clean

# Build the contract
build:
	cargo build --target wasm32-unknown-unknown --release
	soroban contract build --release

# Run tests
test:
	cargo test

# Clean build artifacts
clean:
	cargo clean
	rm -rf target

# Optimize contract
optimize:
	soroban contract optimize --wasm target/wasm32-unknown-unknown/release/tip_jar.wasm
