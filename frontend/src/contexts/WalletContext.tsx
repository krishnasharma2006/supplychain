import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { isConnected, getPublicKey, setAllowed } from '@stellar/freighter-api'
import { toast } from 'react-toastify'

interface WalletContextType {
  publicKey: string | null
  isWalletConnected: boolean
  connectWallet: () => Promise<void>
  disconnectWallet: () => void
}

const WalletContext = createContext<WalletContextType | undefined>(undefined)

export const useWallet = () => {
  const context = useContext(WalletContext)
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider')
  }
  return context
}

export const WalletProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [publicKey, setPublicKey] = useState<string | null>(null)
  const [isWalletConnected, setIsWalletConnected] = useState(false)

  useEffect(() => {
    checkWalletConnection()
  }, [])

  const checkWalletConnection = async () => {
    try {
      const connected = await isConnected()
      if (connected) {
        const pubKey = await getPublicKey()
        setPublicKey(pubKey)
        setIsWalletConnected(true)
      }
    } catch (error) {
      console.error('Error checking wallet connection:', error)
    }
  }

  const connectWallet = async () => {
    try {
      // Request permission to access the wallet
      await setAllowed()
      
      const pubKey = await getPublicKey()
      setPublicKey(pubKey)
      setIsWalletConnected(true)
      toast.success('Wallet connected successfully!')
    } catch (error) {
      toast.error('Please install Freighter wallet extension')
      console.error('Error connecting wallet:', error)
    }
  }

  const disconnectWallet = () => {
    setPublicKey(null)
    setIsWalletConnected(false)
    toast.info('Wallet disconnected')
  }

  return (
    <WalletContext.Provider
      value={{
        publicKey,
        isWalletConnected,
        connectWallet,
        disconnectWallet,
      }}
    >
      {children}
    </WalletContext.Provider>
  )
}
