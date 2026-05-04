# 🚀 Stellar Kit

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Stellar](https://img.shields.io/badge/Stellar-Ecosystem-blue)](https://stellar.org/)
[![Soroban](https://img.shields.io/badge/Soroban-Smart%20Contracts-purple)](https://soroban.stellar.org/)

> **Stellar Kit** is an open-source toolkit for the Stellar ecosystem, providing developers with a comprehensive monorepo structure for building modern Stellar blockchain applications.

## 🌟 Features

- **🏗️ Monorepo Architecture**: Built with pnpm and Turborepo for efficient development
- **🌐 Modern Web App**: Next.js application with TypeScript and Tailwind CSS
- **🔗 Wallet Integration**: Built-in Freighter wallet connectivity
- **⚡ Soroban Contracts**: Rust-based smart contracts for Stellar
- **🛠️ Developer Tools**: Pre-configured build pipeline and development environment
- **📱 Responsive Design**: Mobile-first UI components
- **🔧 Type Safety**: Full TypeScript support across all packages

## 📁 Project Structure

```
stellar-kit/
├── apps/
│   └── web/                 # Next.js web application with Stellar SDK
├── contracts/
│   ├── src/                 # TypeScript contract interfaces
│   └── tip-jar/            # Rust Soroban smart contract example
├── packages/               # Shared packages and utilities
├── package.json           # Root package.json with workspace config
├── turbo.json             # Turborepo configuration
├── pnpm-workspace.yaml    # pnpm workspace definition
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** >= 18.0.0
- **pnpm** >= 8.0.0
- **Rust** with WASM target (for contracts)
- **Freighter Wallet** (for web app testing)

### Installation

```bash
# Clone the repository
git clone https://github.com/OpenStellarLabs/stellar-kit.git
cd stellar-kit

# Install dependencies
pnpm install

# Start development servers
pnpm dev
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development servers for all packages |
| `pnpm build` | Build all packages and contracts |
| `pnpm test` | Run tests for all packages |
| `pnpm lint` | Lint all packages |
| `pnpm clean` | Clean build artifacts |

## 🌐 Web Application

The web application (`apps/web`) provides a modern interface for interacting with Stellar blockchain:

### Features
- **Wallet Connection**: Connect to Freighter wallet
- **Account Management**: View public keys and balances
- **Contract Interaction**: Deploy and interact with Soroban contracts
- **Responsive Design**: Works on desktop and mobile

### Development

```bash
# Start web app development server
pnpm --filter @openstellarlabs/web dev

# Build for production
pnpm --filter @openstellarlabs/web build
```

Access the application at `http://localhost:3000`

## 🔗 Smart Contracts

Soroban smart contracts are written in Rust and located in the `contracts/` directory:

### Example Contract: Tip Jar

The `tip-jar` contract demonstrates:
- Contract initialization with admin
- Deposit functionality
- Admin-only balance viewing
- Comprehensive test suite

### Development

```bash
# Build all contracts
pnpm --filter @openstellarlabs/contracts build

# Build specific contract
cd contracts/tip-jar
cargo build --target wasm32-unknown-unknown --release

# Run tests
cargo test

# Deploy contract (requires Stellar network access)
soroban contract deploy --wasm target/wasm32-unknown-unknown/release/tip_jar.wasm
```

## 🛠️ Development Workflow

### 1. Setting Up the Environment

See [CONTRIBUTING.md](./CONTRIBUTING.md) for detailed setup instructions.

### 2. Making Changes

- **Web App**: Make changes in `apps/web/`
- **Contracts**: Make changes in `contracts/*/src/`
- **Shared Code**: Add to `packages/`

### 3. Testing

```bash
# Run all tests
pnpm test

# Test specific package
pnpm --filter @openstellarlabs/web test
pnpm --filter @openstellarlabs/contracts test
```

## 📚 Documentation

- [Stellar Documentation](https://developers.stellar.org/)
- [Soroban Documentation](https://soroban.stellar.org/docs)
- [Freighter Wallet](https://freighter.app/)

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](./CONTRIBUTING.md) for details on:

- Code of Conduct
- Development Setup
- Pull Request Process
- Coding Standards

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## 🙏 Acknowledgments

- [Stellar Development Foundation](https://stellar.org/) for the amazing blockchain platform
- [Soroban Team](https://soroban.stellar.org/) for the smart contract platform
- [Freighter](https://freighter.app/) for the wallet integration
- The open-source community for inspiration and tools

## 📞 Support

- 📧 Email: support@openstellarlabs.org
- 💬 Discord: [Join our community](https://discord.gg/stellar)
- 🐛 Issues: [Report bugs](https://github.com/OpenStellarLabs/stellar-kit/issues)
- 💡 Ideas: [Request features](https://github.com/OpenStellarLabs/stellar-kit/discussions)

---

**Built with ❤️ by the Stellar community**
