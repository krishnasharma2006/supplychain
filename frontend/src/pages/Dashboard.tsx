import { FaBox, FaCheckCircle, FaTruck, FaExclamationTriangle } from 'react-icons/fa'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const Dashboard = () => {
  const stats = [
    { label: 'Total Products', value: '1,234', icon: FaBox, color: 'bg-blue-500' },
    { label: 'Verified', value: '1,180', icon: FaCheckCircle, color: 'bg-green-500' },
    { label: 'In Transit', value: '42', icon: FaTruck, color: 'bg-yellow-500' },
    { label: 'Issues', value: '12', icon: FaExclamationTriangle, color: 'bg-red-500' },
  ]

  const chartData = [
    { month: 'Jan', products: 65 },
    { month: 'Feb', products: 78 },
    { month: 'Mar', products: 90 },
    { month: 'Apr', products: 105 },
    { month: 'May', products: 125 },
    { month: 'Jun', products: 142 },
  ]

  const recentProducts = [
    { id: 1, name: 'Laptop XPS 15', status: 'Verified', date: '2024-01-15' },
    { id: 2, name: 'Smartphone Pro', status: 'In Transit', date: '2024-01-14' },
    { id: 3, name: 'Tablet Air', status: 'Customs Cleared', date: '2024-01-13' },
    { id: 4, name: 'Headphones Elite', status: 'Verified', date: '2024-01-12' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Overview of your supply chain operations</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="text-white text-2xl" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Chart */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Product Creation Trend</h2>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="products" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Products */}
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Recent Products</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Product ID</th>
                <th className="text-left py-3 px-4">Name</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {recentProducts.map((product) => (
                <tr key={product.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">#{product.id}</td>
                  <td className="py-3 px-4 font-medium">{product.name}</td>
                  <td className="py-3 px-4">
                    <span className={`badge ${
                      product.status === 'Verified' ? 'badge-success' :
                      product.status === 'In Transit' ? 'badge-warning' :
                      'badge-info'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600">{product.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
