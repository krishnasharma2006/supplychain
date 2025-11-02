import { useState } from 'react'
import { useWallet } from '../contexts/WalletContext'
import { toast } from 'react-toastify'
import { FaUserPlus, FaUserMinus, FaShieldAlt } from 'react-icons/fa'

const AdminPanel = () => {
  const { isWalletConnected } = useWallet()
  const [activeTab, setActiveTab] = useState<'participants' | 'authorities'>('participants')
  
  const [participantForm, setParticipantForm] = useState({
    address: '',
    role: '',
  })

  const [authorityForm, setAuthorityForm] = useState({
    address: '',
  })

  const handleVerifyParticipant = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isWalletConnected) {
      toast.error('Please connect your wallet first')
      return
    }
    // TODO: Call smart contract
    toast.success('Participant verified successfully!')
    setParticipantForm({ address: '', role: '' })
  }

  const handleAddAuthority = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isWalletConnected) {
      toast.error('Please connect your wallet first')
      return
    }
    // TODO: Call smart contract
    toast.success('Authority added successfully!')
    setAuthorityForm({ address: '' })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
        <p className="text-gray-600 mt-1">Manage participants and authorities</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 border-b">
        <button
          onClick={() => setActiveTab('participants')}
          className={`pb-4 px-4 font-semibold transition-colors ${
            activeTab === 'participants'
              ? 'border-b-2 border-primary-600 text-primary-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Participants
        </button>
        <button
          onClick={() => setActiveTab('authorities')}
          className={`pb-4 px-4 font-semibold transition-colors ${
            activeTab === 'authorities'
              ? 'border-b-2 border-primary-600 text-primary-600'
              : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          Authorities
        </button>
      </div>

      {/* Participants Tab */}
      {activeTab === 'participants' && (
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Verify Participant</h2>
            <form onSubmit={handleVerifyParticipant} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Stellar Address
                </label>
                <input
                  type="text"
                  value={participantForm.address}
                  onChange={(e) => setParticipantForm({ ...participantForm, address: e.target.value })}
                  className="input-field"
                  placeholder="GDPFS...7XQY"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Role
                </label>
                <select
                  value={participantForm.role}
                  onChange={(e) => setParticipantForm({ ...participantForm, role: e.target.value })}
                  className="input-field"
                  required
                >
                  <option value="">Select role</option>
                  <option value="manufacturer">Manufacturer</option>
                  <option value="logistics_partner">Logistics Partner</option>
                  <option value="retailer">Retailer</option>
                  <option value="authority">Authority</option>
                </select>
              </div>
              <button
                type="submit"
                className="btn-primary flex items-center space-x-2"
                disabled={!isWalletConnected}
              >
                <FaUserPlus />
                <span>Verify Participant</span>
              </button>
            </form>
          </div>

          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Verified Participants</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Address</th>
                    <th className="text-left py-3 px-4">Roles</th>
                    <th className="text-left py-3 px-4">Verified At</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3].map((i) => (
                    <tr key={i} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-mono text-sm">GDPFS...7XQY</td>
                      <td className="py-3 px-4">
                        <span className="badge badge-info">manufacturer</span>
                      </td>
                      <td className="py-3 px-4 text-gray-600">2024-01-10</td>
                      <td className="py-3 px-4">
                        <button className="text-red-600 hover:text-red-800">
                          <FaUserMinus />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Authorities Tab */}
      {activeTab === 'authorities' && (
        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Add Authority</h2>
            <form onSubmit={handleAddAuthority} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Stellar Address
                </label>
                <input
                  type="text"
                  value={authorityForm.address}
                  onChange={(e) => setAuthorityForm({ address: e.target.value })}
                  className="input-field"
                  placeholder="GBVOL...3MNB"
                  required
                />
              </div>
              <button
                type="submit"
                className="btn-primary flex items-center space-x-2"
                disabled={!isWalletConnected}
              >
                <FaShieldAlt />
                <span>Add Authority</span>
              </button>
            </form>
          </div>

          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Registered Authorities</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Address</th>
                    <th className="text-left py-3 px-4">Added At</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3].map((i) => (
                    <tr key={i} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-mono text-sm">GBVOL...3MNB</td>
                      <td className="py-3 px-4 text-gray-600">2024-01-10</td>
                      <td className="py-3 px-4">
                        <button className="text-red-600 hover:text-red-800">
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminPanel
