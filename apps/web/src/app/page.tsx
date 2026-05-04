import WalletConnect from '@/components/WalletConnect';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="z-10 max-w-4xl w-full items-center justify-center text-center">
        <h1 className="text-4xl font-bold mb-8">
          Stellar Kit
        </h1>
        
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold mb-4">
            Welcome to Stellar Kit
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            A comprehensive toolkit for Stellar blockchain development
          </p>
        </div>

        <div className="mb-8 max-w-md mx-auto">
          <WalletConnect />
        </div>

        <div className="grid text-center lg:max-w-4xl lg:w-full lg:mb-0 lg:grid-cols-2 lg:text-left gap-6">
          <div className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30">
            <h3 className="mb-3 text-2xl font-semibold">
              Web App
            </h3>
            <p className="m-0 max-w-[30ch] text-sm opacity-70">
              Next.js application for interacting with Stellar blockchain
            </p>
          </div>

          <div className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 hover:dark:border-neutral-700 hover:dark:bg-neutral-800/30">
            <h3 className="mb-3 text-2xl font-semibold">
              Smart Contracts
            </h3>
            <p className="m-0 max-w-[30ch] text-sm opacity-70">
              Soroban smart contracts for Stellar
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
