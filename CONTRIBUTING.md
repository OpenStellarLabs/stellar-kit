# 🤝 Contributing to Stellar Kit

Thank you for your interest in contributing to Stellar Kit! This guide will help you get started with the development process.

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Development Setup](#development-setup)
- [Project Structure](#project-structure)
- [Development Workflow](#development-workflow)
- [Testing](#testing)
- [Code Standards](#code-standards)
- [Pull Request Process](#pull-request-process)
- [Code of Conduct](#code-of-conduct)

## 🛠️ Prerequisites

### Required Software

- **Node.js** >= 18.0.0
- **pnpm** >= 8.0.0
- **Rust** (latest stable)
- **Git**

### Development Tools

- **VS Code** (recommended)
- **Freighter Wallet** (browser extension for testing)
- **Docker** (optional, for contract testing)

## 🚀 Development Setup

### 1. Clone the Repository

```bash
git clone https://github.com/OpenStellarLabs/stellar-kit.git
cd stellar-kit
```

### 2. Install pnpm (if not already installed)

```bash
# Using npm
npm install -g pnpm

# Using Homebrew (macOS)
brew install pnpm

# Using Chocolatey (Windows)
choco install pnpm
```

### 3. Install Rust and WASM Target

```bash
# Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Add WASM target for Soroban contracts
rustup target add wasm32-unknown-unknown

# Install Soroban CLI
cargo install soroban-cli
```

### 4. Install Dependencies

```bash
# Install all monorepo dependencies
pnpm install
```

### 5. Environment Setup

Create environment files for development:

```bash
# Copy environment templates
cp apps/web/.env.example apps/web/.env.local
```

### 6. Verify Setup

```bash
# Run all tests to verify setup
pnpm test

# Start development servers
pnpm dev
```

## 📁 Project Structure

```
stellar-kit/
├── apps/
│   └── web/                 # Next.js web application
│       ├── src/
│       │   ├── app/        # App Router pages
│       │   ├── components/  # React components
│       │   └── lib/        # Utility functions
│       └── package.json
├── contracts/
│   ├── src/                # TypeScript contract interfaces
│   └── tip-jar/           # Rust Soroban contracts
│       ├── src/
│       │   └── lib.rs     # Contract implementation
│       ├── Cargo.toml     # Rust dependencies
│       └── Contract.toml  # Soroban configuration
├── packages/              # Shared packages (empty for now)
├── package.json          # Root package configuration
├── turbo.json           # Turborepo configuration
├── pnpm-workspace.yaml  # pnpm workspace definition
└── .windsurfrules       # AI agent guidelines
```

## 🔄 Development Workflow

### 1. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
```

### 2. Make Changes

- **Web App Changes**: Edit files in `apps/web/`
- **Contract Changes**: Edit files in `contracts/*/src/`
- **Shared Code**: Add to `packages/`

### 3. Test Your Changes

```bash
# Run all tests
pnpm test

# Test specific package
pnpm --filter @openstellarlabs/web test
pnpm --filter @openstellarlabs/contracts test

# Run development servers
pnpm dev
```

### 4. Commit Your Changes

```bash
# Stage changes
git add .

# Commit with conventional commit message
git commit -m "feat: add wallet connection component"
```

### 5. Push and Create Pull Request

```bash
git push origin feature/your-feature-name
```

Then create a pull request on GitHub.

## 🧪 Testing

### Web Application Tests

```bash
# Run Next.js tests
pnpm --filter @openstellarlabs/web test

# Run with coverage
pnpm --filter @openstellarlabs/web test --coverage
```

### Smart Contract Tests

```bash
# Run Rust contract tests
cd contracts/tip-jar
cargo test

# Run with output
cargo test -- --nocapture

# Run specific test
cargo test test_tip_jar
```

### Integration Tests

```bash
# Run all tests across the monorepo
pnpm test

# Run linting
pnpm lint

# Build all packages
pnpm build
```

## 📝 Code Standards

### TypeScript/JavaScript

- Use **TypeScript** for all new code
- Follow **ESLint** configuration
- Use **Prettier** for formatting
- Prefer **ES6+** syntax
- Use **absolute imports** with path aliases

```typescript
// Good
import WalletConnect from '@/components/WalletConnect';
import { StellarService } from '@/lib/stellar';

// Avoid
import WalletConnect from '../../../components/WalletConnect';
```

### Rust/Soroban

- Follow **Rust 2021** edition standards
- Use **`cargo fmt`** for formatting
- Use **`cargo clippy`** for linting
- Write comprehensive tests
- Document public functions with doc comments

```rust
/// Initialize the contract with an admin address
/// 
/// # Arguments
/// 
/// * `admin` - The address that will have admin privileges
/// 
/// # Panics
/// 
/// Panics if the contract is already initialized
pub fn init(env: Env, admin: Address) {
    // Implementation
}
```

### React Components

- Use **functional components** with hooks
- Follow **React 18+** patterns
- Use **Tailwind CSS** for styling
- Implement proper TypeScript types
- Handle loading and error states

```typescript
interface WalletConnectProps {
  onConnect?: (publicKey: string) => void;
}

export default function WalletConnect({ onConnect }: WalletConnectProps) {
  // Component implementation
}
```

### Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/) specification:

- `feat:` New features
- `fix:` Bug fixes
- `docs:` Documentation changes
- `style:` Code style changes (formatting, etc.)
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Build process or auxiliary tool changes

## 🔄 Pull Request Process

### 1. Before Submitting

- [ ] All tests pass
- [ ] Code follows project standards
- [ ] Documentation is updated
- [ ] Commit messages are conventional
- [ ] Branch is up-to-date with main

### 2. PR Description Template

```markdown
## 📝 Description
Brief description of the change

## 🔄 Changes
- List of changes made

## 🧪 Testing
- How the changes were tested
- Test coverage details

## 📸 Screenshots
If applicable, add screenshots

## 📋 Checklist
- [ ] Tests pass
- [ ] Code follows standards
- [ ] Documentation updated
```

### 3. Review Process

1. **Automated Checks**: CI/CD pipeline runs tests and linting
2. **Code Review**: Maintainer reviews for code quality and standards
3. **Approval**: Maintainer approves and merges the PR

## 🤝 Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inclusive environment for all contributors.

### Our Standards

- Use welcoming and inclusive language
- Be respectful of different viewpoints and experiences
- Gracefully accept constructive criticism
- Focus on what is best for the community
- Show empathy towards other community members

### Enforcement

Project maintainers have the right and responsibility to remove, edit, or reject comments, commits, code, wiki edits, issues, and other contributions that are not aligned with this Code of Conduct.

## 🆘 Getting Help

### Resources

- [Stellar Documentation](https://developers.stellar.org/)
- [Soroban Documentation](https://soroban.stellar.org/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Rust Documentation](https://doc.rust-lang.org/)

### Community

- **Discord**: [Stellar Community](https://discord.gg/stellar)
- **GitHub Issues**: [Report bugs](https://github.com/OpenStellarLabs/stellar-kit/issues)
- **GitHub Discussions**: [Ask questions](https://github.com/OpenStellarLabs/stellar-kit/discussions)

### Maintainers

- Reach out to project maintainainers for guidance
- Request code reviews for complex changes
- Ask for help with development setup

## 📄 License

By contributing to Stellar Kit, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to Stellar Kit! 🚀
