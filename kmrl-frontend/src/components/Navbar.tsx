import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import LoginModal from './LoginModal'
import type { User } from '../hooks/useAuth'

interface NavbarProps {
  toggleSidebar: () => void
  toggleChatbot: () => void
  isAuthenticated: boolean
  currentUser: User | null
  onLogin: (username: string, password: string) => Promise<boolean>
  onLogout: () => void
}

const Navbar: React.FC<NavbarProps> = ({
  toggleSidebar,
  toggleChatbot,
  isAuthenticated,
  currentUser,
  onLogin,
  onLogout
}) => {
  const [loginModalOpen, setLoginModalOpen] = useState(false)

  return (
    <>
      <nav className="bg-olive text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Title */}
            <div className="flex items-center space-x-4">
              <Link to="/" className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <span className="text-olive font-bold text-xl">K</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold">KMRL</h1>
                  <p className="text-xs text-olive-200">Document Workflow</p>
                </div>
              </Link>
            </div>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-6">
              <Link 
                to="/" 
                className="hover:text-olive-200 transition-colors font-medium"
              >
                Home
              </Link>
              
              {isAuthenticated && (
                <>
                  <Link 
                    to={`/dashboard/${currentUser?.department}`}
                    className="hover:text-olive-200 transition-colors font-medium"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={toggleSidebar}
                    className="hover:text-olive-200 transition-colors font-medium"
                  >
                    Menu
                  </button>
                </>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-4">
              {/* Chatbot Button */}
              <button
                onClick={toggleChatbot}
                className="p-2 hover:bg-olive-600 rounded-lg transition-colors"
                title="AI Assistant"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </button>

              {/* User Section */}
              {isAuthenticated ? (
                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <div className="text-sm font-medium">{currentUser?.fullName}</div>
                    <div className="text-xs text-olive-200 capitalize">{currentUser?.department}</div>
                  </div>
                  <button
                    onClick={onLogout}
                    className="bg-olive-600 hover:bg-olive-700 px-4 py-2 rounded-lg transition-colors text-sm font-medium"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setLoginModalOpen(true)}
                  className="bg-white text-olive hover:bg-olive-50 px-4 py-2 rounded-lg transition-colors font-medium"
                >
                  Login
                </button>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={toggleSidebar}
                className="md:hidden p-2 hover:bg-olive-600 rounded-lg transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onLogin={onLogin}
      />
    </>
  )
}

export default Navbar