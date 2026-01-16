import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Receipt, 
  Package, 
  FileText, 
  Database, 
  Settings,
  User
} from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { apiService } from '../services/api';

interface MenuItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  path: string;
}

const menuItems: MenuItem[] = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Receipt, label: 'Billing', path: '/billing' },
  { icon: Package, label: 'Products', path: '/products' },
  { icon: FileText, label: 'Reports', path: '/reports' },
  { icon: Database, label: 'Backup', path: '/backup' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export default function Sidebar() {
  const location = useLocation();
  const { data: profileData } = useFetch(() => apiService.getAdminProfile());

  return (
    <div className="fixed left-0 top-0 h-full w-20 bg-gradient-to-b from-purple-800 to-blue-900 border-r border-purple-800 flex flex-col items-center py-6 z-50 shadow-lg">
      {/* Menu Items */}
      <div className="flex-1 flex flex-col items-center space-y-6 w-full">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || 
            (item.path === '/dashboard' && location.pathname === '/');
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center w-full py-3 transition-all duration-200 rounded-lg mx-2 ${
                isActive
                  ? 'bg-white text-blue-600 shadow-md'
                  : 'text-blue-100 hover:bg-blue-500 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5 mb-1" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>

      {/* Admin Profile Section */}
      <div className="w-full px-2 border-t border-blue-500 pt-4">
        <Link
          to="/profile"
          className="flex flex-col items-center justify-center w-full py-2 rounded-lg hover:bg-blue-500 transition-all duration-200"
        >
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center mb-2 shadow-md">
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
          <span className="text-xs font-semibold text-white text-center">
            {profileData?.name || 'Admin'}
          </span>
          <span className="text-xs text-blue-100 text-center mt-1">
            {profileData?.role || 'Administrator'}
          </span>
        </Link>
      </div>
    </div>
  );
}

