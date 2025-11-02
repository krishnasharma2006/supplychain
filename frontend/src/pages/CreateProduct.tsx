import { useState } from 'react'
import { useWallet } from '../contexts/WalletContext'
import { toast } from 'react-toastify'
import { FaPlus } from 'react-icons/fa'

const CreateProduct = () => {
  const { isWalletConnected } = useWallet()
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    serialNumber: '',
    category: '',
    metadata: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!isWalletConnected) {
      toast.error('Please connect your wallet first')
      return
    }

    // TODO: Call smart contract to create product
    toast.success('Product created successfully!')
    
    // Reset form
    setFormData({
      name: '',
      description: '',
      serialNumber: '',
      category: '',
      metadata: '',
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Create New Product</h1>
        <p className="text-gray-600 mt-1">Register a new product on the blockchain</p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product Name *
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="input-field"
              placeholder="e.g., Laptop XPS 15"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="input-field"
              rows={4}
              placeholder="Product description..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Serial Number *
              </label>
              <input
                type="text"
                name="serialNumber"
                value={formData.serialNumber}
                onChange={handleChange}
                className="input-field"
                placeholder="ABC123XYZ"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="input-field"
                required
              >
                <option value="">Select category</option>
                <option value="electronics">Electronics</option>
                <option value="pharmaceuticals">Pharmaceuticals</option>
                <option value="food">Food & Beverage</option>
                <option value="automotive">Automotive</option>
                <option value="textiles">Textiles</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Metadata (JSON)
            </label>
            <textarea
              name="metadata"
              value={formData.metadata}
              onChange={handleChange}
              className="input-field font-mono text-sm"
              rows={4}
              placeholder='{"manufacturer": "ABC Corp", "batch": "2024-01"}'
            />
          </div>

          <div className="flex items-center justify-between pt-4">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setFormData({
                name: '',
                description: '',
                serialNumber: '',
                category: '',
                metadata: '',
              })}
            >
              Reset
            </button>
            <button
              type="submit"
              className="btn-primary flex items-center space-x-2"
              disabled={!isWalletConnected}
            >
              <FaPlus />
              <span>Create Product</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateProduct
