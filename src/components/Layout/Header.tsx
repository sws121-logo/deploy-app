import React from 'react';
import { Link } from 'react-router-dom';
import { GitBranch, User, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const Header: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <header className="bg-gray-900 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-2 text-white hover:text-purple-400 transition-colors">
              <GitBranch className="w-8 h-8" />
              <span className="text-xl font-bold">DeployFast</span>
            </Link>
            <nav className="hidden md:flex space-x-8 ml-8">
              <Link to="/dashboard" className="text-gray-300 hover:text-white transition-colors">
                Dashboard
              </Link>
              <Link to="/projects" className="text-gray-300 hover:text-white transition-colors">
                Projects
              </Link>
              <Link to="/settings" className="text-gray-300 hover:text-white transition-colors">
                Settings
              </Link>
            </nav>
          </div>
          
          {user && (
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-8 h-8 rounded-full"
                />
                <span className="text-white text-sm font-medium hidden sm:block">
                  {user.name}
                </span>
              </div>
              <button
                onClick={logout}
                className="text-gray-400 hover:text-white transition-colors p-2"
                title="Sign out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;