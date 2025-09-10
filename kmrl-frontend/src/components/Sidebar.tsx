import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  isAuthenticated: boolean
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, isAuthenticated }) => {
  const navigate = useNavigate()

  const departments = [
    { id: 'engineering', name: 'Engineering', icon: '⚙️' },
    { id: 'procurement', name: 'Procurement', icon: '📦' },
    { id: 'finance', name: 'Finance', icon: '💰' },
    { id: 'hr', name: 'Human Resources', icon: '👥' }
  ]

  const handleDepartmentClick = (departmentId: string) => {
    navigate(`/dashboard/${departmentId}`)
    onClose()
  }

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } w-80`}>
        
        {/* Header */}
        <div className="bg-olive text-white p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Navigation</h2>
            <button
              onClick={onClose}
              className="text-white hover:text-olive-200 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Menu Items */}
        <div className="p-6">
          {/* Main Navigation */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Main Menu
            </h3>
            <nav className="space-y-2">
              <Link
                to="/"
                onClick={onClose}
                className="flex items-center px-4 py-3 text-gray-700 hover:bg-olive-50 hover:text-olive rounded-lg transition-colors"
              >
                <span className="mr-3">🏠</span>
                Home
              </Link>
              
              {isAuthenticated && (
                <Link
                  to="/dashboard"
                  onClick={onClose}
                  className="flex items-center px-4 py-3 text-gray-700 hover:bg-olive-50 hover:text-olive rounded-lg transition-colors"
                >
                  <span className="mr-3">📊</span>
                  Dashboard
                </Link>
              )}
            </nav>
          </div>

          {/* Departments */}
          {isAuthenticated && (
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Departments
              </h3>
              <nav className="space-y-2">
                {departments.map((dept) => (
                  <button
                    key={dept.id}
                    onClick={() => handleDepartmentClick(dept.id)}
                    className="w-full flex items-center px-4 py-3 text-left text-gray-700 hover:bg-olive-50 hover:text-olive rounded-lg transition-colors"
                  >
                    <span className="mr-3">{dept.icon}</span>
                    {dept.name}
                  </button>
                ))}
              </nav>
            </div>
          )}

          {/* Quick Actions */}
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
              Quick Actions
            </h3>
            <nav className="space-y-2">
              <button className="w-full flex items-center px-4 py-3 text-left text-gray-700 hover:bg-olive-50 hover:text-olive rounded-lg transition-colors">
                <span className="mr-3">📄</span>
                New Document
              </button>
              <button className="w-full flex items-center px-4 py-3 text-left text-gray-700 hover:bg-olive-50 hover:text-olive rounded-lg transition-colors">
                <span className="mr-3">🔍</span>
                Search Documents
              </button>
              <button className="w-full flex items-center px-4 py-3 text-left text-gray-700 hover:bg-olive-50 hover:text-olive rounded-lg transition-colors">
                <span className="mr-3">📈</span>
                Reports
              </button>
              <button className="w-full flex items-center px-4 py-3 text-left text-gray-700 hover:bg-olive-50 hover:text-olive rounded-lg transition-colors">
                <span className="mr-3">⚙️</span>
                Settings
              </button>
            </nav>
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            KMRL Document Workflow System v2.0
          </p>
        </div>
      </div>
    </>
  )
}

export default Sidebar
