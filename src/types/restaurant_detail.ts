import type RestaurantRow from './restaurant_row';
export default interface RestaurantDetail {
  restaurant: RestaurantRow;
  branches: { id: string; name: string; city?: string; isActive: boolean }[];
  staffCount: number;
  orderCount: number;
  customerCount: number;
  connections: {
    id: string;
    branchId: string;
    number: string;
    status: string;
    connectedAt?: string;
    invoiceOnComplete?: boolean;
  }[];
  recentOrders: {
    id: string;
    dailyToken: number;
    branchId: string;
    type: string;
    status: string;
    paymentStatus: string;
    total: number;
    createdAt?: string;
  }[];
}
