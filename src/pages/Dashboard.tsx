import { useFetch } from '../hooks/useFetch';
import { apiService } from '../services/api';
import DashboardLayout from '../layouts/DashboardLayout';
import StatCard from '../components/StatCard';
import DataTable from '../components/DataTable';
import { 
  DollarSign, 
  Calendar, 
  Package, 
  AlertTriangle 
} from 'lucide-react';
import type { Invoice } from '../types/invoice';
import type { Product } from '../types/product';

export default function Dashboard() {
  const { data: statsData, loading: statsLoading, error: statsError } = useFetch(() => 
    apiService.getDashboardStats()
  );
  
  const { data: invoicesData, loading: invoicesLoading, error: invoicesError } = useFetch(() => 
    apiService.getRecentInvoices()
  );
  
  const { data: productsData, loading: productsLoading, error: productsError } = useFetch(() => 
    apiService.getLowStockProducts()
  );

  return (
    <DashboardLayout pageTitle="Dashboard">
      {/* Welcome Section */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Welcome, Admin!</h2>
        <p className="text-gray-600 mt-1">Here's what's happening with your billing today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsLoading ? (
          <>
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 animate-pulse"
              >
                <div className="h-4 bg-gray-200 rounded w-24 mb-4"></div>
                <div className="h-8 bg-gray-200 rounded w-32 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-20"></div>
              </div>
            ))}
          </>
        ) : statsError ? (
          <div className="col-span-4 bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-600">Error loading stats: {statsError.message}</p>
          </div>
        ) : statsData ? (
          <>
            <StatCard
              title="Total Sales Today"
              amount={statsData.totalSalesToday.amount}
              differenceText={statsData.totalSalesToday.differenceText}
              difference={statsData.totalSalesToday.difference}
              icon={<DollarSign className="w-5 h-5" />}
            />
            <StatCard
              title="Total Sales This Month"
              amount={statsData.totalSalesThisMonth.amount}
              differenceText={statsData.totalSalesThisMonth.differenceText}
              difference={statsData.totalSalesThisMonth.difference}
              icon={<Calendar className="w-5 h-5" />}
            />
            <StatCard
              title="Total Products"
              amount={statsData.totalProducts.count}
              differenceText={statsData.totalProducts.differenceText}
              difference={statsData.totalProducts.difference}
              icon={<Package className="w-5 h-5" />}
            />
            <StatCard
              title="Low Stock Products"
              amount={statsData.lowStockProducts.count}
              differenceText={statsData.lowStockProducts.differenceText}
              difference={statsData.lowStockProducts.difference}
              icon={<AlertTriangle className="w-5 h-5" />}
            />
          </>
        ) : null}
      </div>

      {/* Tables Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Invoices Table */}
        <DataTable<Invoice>
          title="Recent Invoices"
          data={invoicesData || null}
          loading={invoicesLoading}
          error={invoicesError}
          viewAllLink="/billing"
          columns={[
            { key: 'invoiceNumber', label: 'Invoice #' },
            { key: 'customerName', label: 'Customer Name' },
            { key: 'date', label: 'Date' },
            { key: 'totalAmount', label: 'Total Amount (₹)' },
          ]}
        />

        {/* Low Stock Products Table */}
        <DataTable<Product>
          title="Low Stock Products"
          data={productsData || null}
          loading={productsLoading}
          error={productsError}
          viewAllLink="/products"
          columns={[
            { key: 'productName', label: 'Product Name' },
            { key: 'category', label: 'Category' },
            { 
              key: 'stock', 
              label: 'Stock',
              render: (item) => (
                <span className={item.stock < 10 ? 'text-red-600 font-semibold' : ''}>
                  {item.stock}
                </span>
              )
            },
            { key: 'price', label: 'Price (₹)' },
          ]}
        />
      </div>
    </DashboardLayout>
  );
}

