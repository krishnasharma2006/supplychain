import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaSearch } from 'react-icons/fa'

const TrackProduct = () => {
  const [productId, setProductId] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (productId.trim()) {
      navigate(`/product/${productId}`)
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Track Product</h1>
        <p className="text-gray-600 mt-1">Search for a product to view its complete journey</p>
      </div>

      <div className="card">
        <form onSubmit={handleSearch} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product ID
            </label>
            <div className="flex space-x-3">
              <input
                type="text"
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
                className="input-field"
                placeholder="Enter product ID (e.g., 123)"
                required
              />
              <button type="submit" className="btn-primary flex items-center space-x-2 px-6">
                <FaSearch />
                <span>Search</span>
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="card mt-6">
        <h2 className="text-xl font-semibold mb-4">Recent Searches</h2>
        <div className="space-y-2">
          {[1, 2, 3, 4, 5].map((id) => (
            <button
              key={id}
              onClick={() => navigate(`/product/${id}`)}
              className="w-full text-left px-4 py-3 border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Product #{id}</p>
                  <p className="text-sm text-gray-600">Last viewed: 2 hours ago</p>
                </div>
                <FaSearch className="text-gray-400" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TrackProduct
