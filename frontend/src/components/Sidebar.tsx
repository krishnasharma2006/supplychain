import { Link, useLocation } from 'react-router-dom'
import { FaHome, FaPlus, FaSearch, FaUserShield } from 'react-icons/fa'

const Sidebar = () => {
  const location = useLocation()

  const menuItems = [
    { path: '/', icon: FaHome, label: 'Dashboard' },
    { path: '/create-product', icon: FaPlus, label: 'Create Product' },
    { path: '/track-product', icon: FaSearch, label: 'Track Product' },
    { path: '/admin', icon: FaUserShield, label: 'Admin Panel' },
  ]

  return (
    <aside className="fixed left-0 top-16 h-screen w-64 bg-white shadow-lg">
      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary-100 text-primary-700 font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="text-xl" />
                  <span>{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar
