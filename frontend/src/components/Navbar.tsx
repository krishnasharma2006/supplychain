import { useWallet } from '../contexts/WalletContext'
import { FaWallet } from 'react-icons/fa'

const Navbar = () => {
  const { publicKey, isWalletConnected, connectWallet, disconnectWallet } = useWallet()

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-primary-600">
                🔗 Supply Chain Tracker
              </h1>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {isWalletConnected ? (
              <div className="flex items-center space-x-3">
                <span className="px-4 py-2 bg-green-100 text-green-800 rounded-lg font-medium">
                  {formatAddress(publicKey!)}
                </span>
                <button
                  onClick={disconnectWallet}
                  className="btn-secondary"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <button
                onClick={connectWallet}
                className="btn-primary flex items-center space-x-2"
              >
                <FaWallet />
                <span>Connect Wallet</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
