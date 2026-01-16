export interface DashboardStats {
  totalSalesToday: {
    amount: number;
    difference: number;
    differenceText: string;
  };
  totalSalesThisMonth: {
    amount: number;
    difference: number;
    differenceText: string;
  };
  totalProducts: {
    count: number;
    difference: number;
    differenceText: string;
  };
  lowStockProducts: {
    count: number;
    difference: number;
    differenceText: string;
  };
}

export interface DashboardStatsResponse {
  success: boolean;
  data: DashboardStats;
  message?: string;
}

