import { useParams } from 'react-router-dom'
import { FaCheckCircle, FaTruck, FaBox, FaMapMarkerAlt } from 'react-icons/fa'

const ProductDetails = () => {
  const { id } = useParams()

  const product = {
    id: id,
    name: 'Laptop XPS 15',
    serialNumber: 'ABC123XYZ',
    category: 'Electronics',
    createdBy: 'GDPFS...7XQY',
    createdAt: '2024-01-10T10:30:00Z',
    currentHolder: 'GCXKG...9ABC',
  }

  const checkpoints = [
    {
      timestamp: '2024-01-10T10:30:00Z',
      status: 'Created',
      verifiedBy: 'GDPFS...7XQY',
      metadata: 'Initial creation by manufacturer',
      icon: FaBox,
      color: 'bg-blue-500',
    },
    {
      timestamp: '2024-01-11T14:20:00Z',
      status: 'Quality Check Passed',
      verifiedBy: 'GBVOL...3MNB',
      metadata: 'Lab: QC-001, All tests passed',
      icon: FaCheckCircle,
      color: 'bg-green-500',
    },
    {
      timestamp: '2024-01-12T09:15:00Z',
      status: 'Custody Transferred',
      verifiedBy: 'GAXCD...8PLQ',
      metadata: 'Transferred to FedEx Logistics',
      icon: FaTruck,
      color: 'bg-yellow-500',
    },
    {
      timestamp: '2024-01-13T16:45:00Z',
      status: 'Customs Cleared',
      verifiedBy: 'GCZYX...4KLM',
      metadata: 'Port of Los Angeles, Container #12345',
      icon: FaMapMarkerAlt,
      color: 'bg-purple-500',
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Product Details</h1>
        <p className="text-gray-600 mt-1">Complete journey and verification history</p>
      </div>

      {/* Product Info Card */}
      <div className="card">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold">{product.name}</h2>
            <p className="text-gray-600">Product ID: #{product.id}</p>
          </div>
          <span className="badge badge-success">Verified</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-gray-600">Serial Number</p>
            <p className="font-medium mt-1">{product.serialNumber}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Category</p>
            <p className="font-medium mt-1">{product.category}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Created By</p>
            <p className="font-medium font-mono text-sm mt-1">{product.createdBy}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Current Holder</p>
            <p className="font-medium font-mono text-sm mt-1">{product.currentHolder}</p>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-6">Product Journey</h2>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>
          
          <div className="space-y-8">
            {checkpoints.map((checkpoint, index) => {
              const Icon = checkpoint.icon
              return (
                <div key={index} className="relative flex items-start space-x-4">
                  {/* Icon */}
                  <div className={`relative z-10 ${checkpoint.color} p-3 rounded-full`}>
                    <Icon className="text-white text-xl" />
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-lg">{checkpoint.status}</h3>
                      <span className="text-sm text-gray-600">
                        {new Date(checkpoint.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-gray-700 mb-2">{checkpoint.metadata}</p>
                    <p className="text-sm text-gray-600">
                      Verified by: <span className="font-mono">{checkpoint.verifiedBy}</span>
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
