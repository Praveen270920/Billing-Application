import { Link } from 'react-router-dom';
import { Search, Bell, User } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { apiService } from '../services/api';

interface NavbarProps {
  pageTitle: string;
}

export default function Navbar({ pageTitle }: NavbarProps) {
  const { data: profileData } = useFetch(() => apiService.getAdminProfile());

  return (
    <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 fixed top-0 left-20 right-0 z-40">
      {/* Page Title */}
      <h1 className="text-xl font-semibold text-gray-900">{pageTitle}</h1>

      {/* Right Section */}
      <div className="flex items-center space-x-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 w-64 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Notification Bell */}
        <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Admin Avatar */}
        <Link to="/profile" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center cursor-pointer ring-2 ring-blue-200 hover:ring-blue-300 transition-all">
            {profileData?.avatar ? (
              <img
                src={profileData.avatar}
                alt="Admin"
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <User className="w-6 h-6 text-blue-600" />
            )}
          </div>
        </Link>
      </div>
    </div>
  );
}

