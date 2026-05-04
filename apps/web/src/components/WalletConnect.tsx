'use client';

import { useState, useEffect } from 'react';
import { freighterApi } from '@stellar/freighter-api';

interface WalletState {
  isConnected: boolean;
  publicKey: string | null;
  isLoading: boolean;
  error: string | null;
}

export default function WalletConnect() {
  const [walletState, setWalletState] = useState<WalletState>({
    isConnected: false,
    publicKey: null,
    isLoading: false,
    error: null,
  });

  useEffect(() => {
    // Check if wallet is already connected on component mount
    checkConnection();
  }, []);

  const checkConnection = async () => {
    try {
      setWalletState(prev => ({ ...prev, isLoading: true, error: null }));
      
      const isConnected = await freighterApi.isConnected();
      if (isConnected) {
        const publicKey = await freighterApi.getPublicKey();
        setWalletState({
          isConnected: true,
          publicKey,
          isLoading: false,
          error: null,
        });
      } else {
        setWalletState(prev => ({ ...prev, isLoading: false }));
      }
    } catch (error) {
      setWalletState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Failed to check connection',
      }));
    }
  };

  const connectWallet = async () => {
    try {
      setWalletState(prev => ({ ...prev, isLoading: true, error: null }));
      
      // Check if Freighter is installed
      const isInstalled = await freighterApi.isInstalled();
      if (!isInstalled) {
        throw new Error('Freighter wallet is not installed. Please install it first.');
      }

      // Connect and get public key
      await freighterApi.connect();
      const publicKey = await freighterApi.getPublicKey();
      
      setWalletState({
        isConnected: true,
        publicKey,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      setWalletState(prev => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Failed to connect wallet',
      }));
    }
  };

  const disconnectWallet = () => {
    setWalletState({
      isConnected: false,
      publicKey: null,
      isLoading: false,
      error: null,
    });
  };

  const formatPublicKey = (key: string) => {
    return `${key.slice(0, 8)}...${key.slice(-8)}`;
  };

  if (walletState.isLoading) {
    return (
      <div className="flex items-center justify-center p-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Connecting...</span>
      </div>
    );
  }

  if (walletState.error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
        <p className="text-red-600 text-sm">{walletState.error}</p>
        <button
          onClick={connectWallet}
          className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (walletState.isConnected && walletState.publicKey) {
    return (
      <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-800 font-medium">Wallet Connected</p>
            <p className="text-sm text-gray-600 mt-1">
              Public Key: <span className="font-mono">{formatPublicKey(walletState.publicKey)}</span>
            </p>
            <p className="text-xs text-gray-500 mt-1 font-mono">
              {walletState.publicKey}
            </p>
          </div>
          <button
            onClick={disconnectWallet}
            className="px-3 py-1 bg-gray-600 text-white text-sm rounded hover:bg-gray-700 transition-colors"
          >
            Disconnect
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-center">
      <p className="text-blue-800 mb-3">Connect your Freighter wallet to get started</p>
      <button
        onClick={connectWallet}
        className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors font-medium"
      >
        Connect Wallet
      </button>
      <p className="text-xs text-gray-500 mt-2">
        Don't have Freighter?{' '}
        <a 
          href="https://freighter.app" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          Install here
        </a>
      </p>
    </div>
  );
}
