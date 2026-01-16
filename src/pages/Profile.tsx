import { useFetch } from '../hooks/useFetch';
import { apiService } from '../services/api';
import DashboardLayout from '../layouts/DashboardLayout';
import { LogOut, User, Mail, Shield } from 'lucide-react';

export default function Profile() {
  const { data: profileData, loading, error } = useFetch(() => 
    apiService.getAdminProfile()
  );

  const handleLogout = (): void => {
    localStorage.removeItem('authToken');
    window.location.href = '/login';
  };

  if (loading) {
    return (
      <DashboardLayout pageTitle="Profile">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout pageTitle="Profile">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-600">Error loading profile: {error.message}</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout pageTitle="Profile">
      <div className="max-w-4xl mx-auto">
        {/* Profile Header Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-6">
          <div className="flex items-center space-x-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
              {profileData?.avatar ? (
                <img
                  src={profileData.avatar}
                  alt="Admin"
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <User className="w-12 h-12 text-white" />
              )}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-1">
                {profileData?.name || 'Admin User'}
              </h2>
              <p className="text-gray-600 mb-4">{profileData?.role || 'Administrator'}</p>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                {profileData?.email && (
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4" />
                    <span>{profileData.email}</span>
                  </div>
                )}
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4" />
                  <span>{profileData?.role || 'Administrator'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Details Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-6">Profile Information</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <p className="text-gray-900">{profileData?.name || 'Admin User'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <p className="text-gray-900">{profileData?.email || 'admin@example.com'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Role
                </label>
                <p className="text-gray-900">{profileData?.role || 'Administrator'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  User ID
                </label>
                <p className="text-gray-900 font-mono text-sm">{profileData?.id || 'N/A'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Logout Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Actions</h3>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-3 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 font-medium"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}

